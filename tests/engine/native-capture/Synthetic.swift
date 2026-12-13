import AVFoundation

// Only the test target supplies an entry point and a source. No device or permission APIs.
@main
enum Synthetic: FrameSource {
    static let permissions: Message = ["video": "authorized", "audio": "authorized"]
    static let width = 160, height = 144, fps = 30
    static let video = "synthetic-video", audio = "synthetic-audio", label = "Chromatic - Player 01"
    static let maxDurationMs = 5000

    static func main() throws {
        guard CommandLine.arguments == [CommandLine.arguments[0], "--stdio"] else { exit(2) }
        umask(0o077)
        let transport = Transport()
        transport.run(try Session(transport, source: Synthetic.self))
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
