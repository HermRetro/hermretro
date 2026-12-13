import AVFoundation
import CoreImage

// Only the test target supplies an entry point and a source. No device or permission APIs.
@main
enum Synthetic {
    static let width = 160, height = 144, fps = 60
    static let video = "synthetic-video", audio = "synthetic-audio", label = "Chromatic - Player 01"
    static let maxDurationMs = 5000
    static let stalled = CommandLine.arguments.last == "--stall"

    static let limited = CommandLine.arguments.last == "--limit"
    static let stopAt = limited ? 1024 : RecordingLimit.threshold

    static func main() throws {
        let args = Array(CommandLine.arguments.dropFirst())
        guard args.count == 1, ["--stdio", "--interrupt", "--pending", "--stall", "--gap", "--limit"].contains(args[0])
        else { exit(2) }
        umask(0o077)
        try InventoryChecks.run()
        if limited { try checkRecordingLimit() }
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
        // Force the writer to flush data during a short trial, preserving
        // the top stripe row for the independent decoder.
        if limited, let data = context.data {
            let pixels = data.assumingMemoryBound(to: UInt32.self)
            var seed = UInt32(truncatingIfNeeded: index)
            for i in width * 8..<width * height {
                seed = 1664525 &* seed &+ 1013904223
                pixels[i] = seed
            }
        }
        guard let image = context.makeImage() else { throw Failure.encoding }
        return image
    }
}

// Advance on input timestamps, independently of what the encoder accepts.
// Both packets of a generated pair carry the same timestamp.
struct GeneratedClock {
    private var origin: CMTime?
    private(set) var elapsedMs = 0.0

    mutating func advance(_ sample: Sample) {
        let time: CMTime
        switch sample {
        case .video(let frame): time = frame.time
        case .audio(let packet): time = packet.presentationTimeStamp
        }
        if let origin {
            elapsedMs = (time - origin).seconds * 1000
        } else {
            origin = time
        }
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
        if scenario == "--gap" || scenario == "--limit" { audioGap = 24 }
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
            guard let self, !self.devices.stalled, feed.readyForGeneratedPair else { return }
            self.index += 1
            do {
                let image = try Synthetic.frame(self.index)
                let pts = CMTime(value: Int64(self.index), timescale: 60)
                // Exercise both callback orders, including a video cutoff
                // with its matching audio still in flight.
                let paired = selection.audio != nil && self.devices.audioGap == 0
                if self.devices.audioGap > 0 { self.devices.audioGap -= 1 }
                if paired && !Synthetic.limited { feed.audio(try Tone.packet(self.index)) }
                feed.video(VideoFrame(image: CIImage(cgImage: image), time: pts, received: uptime(),
                                      subtype: kCVPixelFormatType_32BGRA))
                if paired && Synthetic.limited { feed.audio(try Tone.packet(self.index)) }
            } catch { failed(.encoding) }
        }
        // A busy tick consumes neither a 60 Hz timestamp nor a gap packet.
        timer.schedule(deadline: .now(), repeating: .milliseconds(15))
        timer.activate()
    }

    func stop(_ released: @escaping () -> Void) {
        timer.cancel()
        released()
    }
}
