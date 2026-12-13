import AVFoundation
import CoreImage

// Only the test target supplies an entry point and a source. No device or permission APIs.
@main
enum Synthetic {
    static let width = 160, height = 144, fps = 60
    static let video = "synthetic-video", audio = "synthetic-audio", label = "Chromatic - Player 01"
    static let maxDurationMs = 5000
    // Virtual Macs may encode slower than playback. Pace the generated source
    // and expiry together. The stall trial must still expire before the live
    // input watchdog detects a missing device.
    static let clockScale = CommandLine.arguments.last == "--stall" ? 1 : 4

    static func main() throws {
        let args = Array(CommandLine.arguments.dropFirst())
        guard args == ["--stdio"] || args == ["--interrupt"] || args == ["--pending"] || args == ["--stall"] || args == ["--gap"] else { exit(2) }
        umask(0o077)
        try InventoryChecks.run()
        let transport = Transport()
        let fixtures = FixtureDevices()
        fixtures.scenario = args[0]
        transport.run(try Session(transport, devices: fixtures, maxDurationMs: maxDurationMs,
                                  stream: { GeneratedStream(devices: fixtures) }))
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
    var scenario = "--stdio"
    var stalled = false
    var audioGap = 0
    private var changed: ((String) -> Void)?

    func request(_ media: String, completed: @escaping () -> Void) {
        if scenario == "--pending" { return }
        if scenario == "--gap" { audioGap = 24 }
        if scenario == "--stall" { stalled = true }
        if scenario == "--interrupt" { changed?(Synthetic.video) }
        completed()
    }

    func observe(_ changed: @escaping (String) -> Void) { self.changed = changed }

    func discover() -> [Device] {
        let video = Input(id: Synthetic.video, label: Synthetic.label, player: "01")
        let audio = Input(id: Synthetic.audio, label: Synthetic.label, player: "01")
        return [Device(video: video, audio: audio, instance: 1, formats: [
            ["width": Synthetic.width, "height": Synthetic.height, "minFps": Synthetic.fps, "maxFps": Synthetic.fps]
        ])]
    }
}

final class GeneratedStream: Stream {
    private let timer = DispatchSource.makeTimerSource(queue: .main)
    private var index = 0
    private let devices: FixtureDevices

    init(devices: FixtureDevices) { self.devices = devices }

    func start(selection: Selection, feed: Feed, failed: @escaping (Failure) -> Void) {
        timer.setEventHandler { [weak self] in
            guard let self, !self.devices.stalled else { return }
            self.index += 1
            do {
                let image = try Synthetic.frame(self.index)
                let pts = CMTime(value: Int64(self.index), timescale: 60)
                // Exercise the independent audio callback arriving before its video.
                if self.devices.audioGap > 0 {
                    self.devices.audioGap -= 1
                } else if selection.audio != nil {
                    feed.audio(try Synthetic.tone(self.index))
                }
                feed.video(VideoFrame(image: CIImage(cgImage: image), time: pts, received: uptime(),
                                      subtype: kCVPixelFormatType_32BGRA))
            } catch { failed(.encoding) }
        }
        // Run the fixture slightly ahead of wall time. Its timestamps are
        // exactly 60 Hz. The movie must trim every sample beyond one second.
        timer.schedule(deadline: .now(), repeating: .milliseconds(15 * Synthetic.clockScale))
        timer.activate()
    }

    func stop(_ released: @escaping () -> Void) {
        timer.cancel()
        released()
    }
}
