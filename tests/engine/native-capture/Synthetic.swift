import AVFoundation

// Only the test target supplies an entry point and a source. No device or permission APIs.
@main
enum Synthetic: FrameSource {
    static let width = 160, height = 144, fps = 30
    static let video = "synthetic-video", audio = "synthetic-audio", label = "Chromatic - Player 01"
    static let maxDurationMs = 5000

    static func main() throws {
        guard CommandLine.arguments == [CommandLine.arguments[0], "--stdio"] else { exit(2) }
        umask(0o077)
        try InventoryChecks.run()
        let transport = Transport()
        transport.run(try Session(transport, devices: FixtureDevices(), source: Synthetic.self))
    }

    static func time(_ index: Int) -> CMTime {
        CMTime(value: Int64(index), timescale: Int32(fps))
    }

    static func frame(_ index: Int) throws -> CGImage {
        guard let context = CGContext(data: nil, width: width, height: height, bitsPerComponent: 8,
            bytesPerRow: width * 4, space: CGColorSpaceCreateDeviceRGB(),
            bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)
        else { throw Failure.encoding }
        context.setFillColor(gray: 0, alpha: 1)
        context.fill(CGRect(x: 0, y: 0, width: width, height: height))
        context.setFillColor(gray: 1, alpha: 1)
        context.fill(CGRect(x: (index % 10) * 16, y: 0, width: 16, height: height))
        guard let image = context.makeImage() else { throw Failure.encoding }
        return image
    }

    // One 1 kHz mono PCM packet per video frame, sharing its exact time base.
    static func tone(_ index: Int) throws -> CMSampleBuffer {
        let count = 48000 / fps
        guard let format = AVAudioFormat(standardFormatWithSampleRate: 48000, channels: 1),
            let pcm = AVAudioPCMBuffer(pcmFormat: format, frameCapacity: AVAudioFrameCount(count)),
            let samples = pcm.floatChannelData?[0]
        else { throw Failure.encoding }
        pcm.frameLength = pcm.frameCapacity
        for i in 0..<count {
            samples[i] = Float(0.5 * sin(Double(index * count + i) * .pi / 24))
        }
        var sample: CMSampleBuffer?
        var timing = CMSampleTimingInfo(duration: CMTime(value: 1, timescale: 48000),
                                        presentationTimeStamp: time(index), decodeTimeStamp: .invalid)
        guard CMSampleBufferCreate(allocator: nil, dataBuffer: nil, dataReady: false,
            makeDataReadyCallback: nil, refcon: nil, formatDescription: format.formatDescription,
            sampleCount: count, sampleTimingEntryCount: 1, sampleTimingArray: &timing,
            sampleSizeEntryCount: 0, sampleSizeArray: nil, sampleBufferOut: &sample) == noErr,
            let sample,
            CMSampleBufferSetDataBufferFromAudioBufferList(sample, blockBufferAllocator: nil,
                blockBufferMemoryAllocator: nil, flags: 0, bufferList: pcm.audioBufferList) == noErr,
            CMSampleBufferSetDataReady(sample) == noErr
        else { throw Failure.encoding }
        return sample
    }
}

final class FixtureDevices: DeviceProvider {
    var permissions = ["video": "authorized", "audio": "authorized"]
    func request(_ media: String, completed: @escaping () -> Void) { completed() }
    func observe(_ changed: @escaping (String) -> Void) {}

    func discover() -> [Device] {
        let video = Input(id: Synthetic.video, label: Synthetic.label, player: "01")
        let audio = Input(id: Synthetic.audio, label: Synthetic.label, player: "01")
        return [Device(video: video, audio: audio, instance: 1, formats: [
            ["width": Synthetic.width, "height": Synthetic.height, "minFps": Synthetic.fps, "maxFps": Synthetic.fps]
        ])]
    }
}
