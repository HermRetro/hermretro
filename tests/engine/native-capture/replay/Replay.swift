import AVFoundation
import CoreImage
import CryptoKit

// The writer's single serial callback owns both mutable fields. One encoder
// runs at a time and only offline, after the hardware session has closed.
private final class Encoder: @unchecked Sendable {
    let input: ReplayInput
    let movie: Movie
    var index = 0
    var finished = false

    init(_ input: ReplayInput, _ url: URL, _ duration: Int, _ renderer: MovieRenderer) throws {
        self.input = input
        movie = try Movie(url: url, width: 320, height: 288, sound: nil, durationMs: duration, renderer: renderer)
    }

    func encode() async throws {
        try await withCheckedThrowingContinuation { (continuation: CheckedContinuation<Void, Error>) in
            movie.whenReady { [self] in
                guard !finished else { return }
                do {
                    while movie.readyForReplay && index < input.times.count {
                        try autoreleasepool {
                            guard try movie.append(input.frame(index)), movie.videoSamples == index + 1
                            else { throw Failure.encoding }
                            index += 1
                        }
                    }
                    if index == input.times.count {
                        finished = true
                        movie.finish { ok in
                            if ok { continuation.resume() }
                            else { continuation.resume(throwing: Failure.encoding) }
                        }
                    }
                } catch {
                    finished = true
                    continuation.resume(throwing: error)
                }
            }
        }
    }
}

@main
enum Replay {
    static func main() async {
        umask(0o077)
        do {
            let args = CommandLine.arguments
            if args.count == 2 && args[1] == "--fixture" {
                let cycle = Analysis.samples(Array(repeating: "game", count: 2048))
                guard Set(cycle.map { $0 % 30 }).count == 30,
                      [30, 60, 120].allSatisfy({ step in
                          let hits = cycle.filter { $0 % step == 0 }.count
                          return hits > 0 && hits < 5
                      }),
                      Analysis.samples(["a", "b", "a"]) == [0, 1, 2] else { throw Failure.invalid }
                let trial = try ReplayProfile(["60", "8000000", "auto"])
                let probe = try ReplayRenderer(CoreImageRenderer(), trial, cycle, count: 181)
                guard probe.boundaries == [59, 60, 61, 179, 180] else { throw Failure.invalid }
                try checkGroupedFrames()
                try checkLabSync()
                try fixture()
                return
            }
            let count: Int, duration: Int, profile: ReplayProfile?
            let mixed = args.dropFirst().first == "--mixed"
            if mixed {
                profile = try ReplayProfile(Array(args.dropFirst(2)))
                count = 840
                duration = 14_000
                let archive = FrameArchive()
                let source = Source(scene: .mixed, width: 320, yuv: true)
                var hash = SHA256()
                for i in 0..<count {
                    try autoreleasepool { try archive.append(source.make(i, hash: &hash)) }
                }
            } else {
                guard args.count == 3 || (6...7).contains(args.count), let frames = Int(args[1]), let ms = Int(args[2])
                else { throw Failure.invalid }
                count = frames
                duration = ms
                profile = args.count > 3 ? try ReplayProfile(Array(args.dropFirst(3))) : nil
            }
            let input = try ReplayInput(count: count, durationMs: duration, mixed: mixed)
            let samples = Analysis.samples(input.scenes)
            let baseline = try await trial(input, duration, profile, samples) { CoreImageRenderer(rec709: true) }
            let accelerated = try await trial(input, duration, profile, samples) { AccelerateRenderer() }
            var result: Message = ["inputSHA256": input.digest, "frames": count, "matrix": input.color.matrix,
                                   "transfer": input.color.transfer, "primaries": input.color.primaries,
                                   "chroma": input.color.chroma ?? "unspecified",
                                   "coreImage": baseline, "accelerate": accelerated]
            if let profile {
                result["profile"] = ["maxKeyFrameInterval": profile.interval, "bitrate": profile.bitrate,
                                     "requireHardware": profile.hardware] as Message
                result["variant"] = profile.variant
            }
            FileHandle.standardOutput.write(try JSONSerialization.data(withJSONObject: result, options: .sortedKeys))
        } catch {
            FileHandle.standardError.write(Data("Replay failed: \(error)\n".utf8))
            exit(1)
        }
    }

    static func trial(_ input: ReplayInput, _ duration: Int, _ profile: ReplayProfile?, _ samples: Set<Int>,
                      makeRenderer: () -> MovieRenderer) async throws -> Message {
        let url = FileManager.default.temporaryDirectory.appendingPathComponent(uuid() + ".mp4")
        defer { try? FileManager.default.removeItem(at: url) }
        let renderer = try ReplayRenderer(makeRenderer(), profile, samples, count: input.times.count)
        let usage = Usage()
        let encoder = try Encoder(input, url, duration, renderer)
        try await encoder.encode()
        let resources = usage.report()
        let accelerated = renderer.base as? AccelerateRenderer
        try accelerated?.requireConversions(input.times.count)
        var report = try await Analysis(input: input, asset: AVURLAsset(url: url)).read(renderer, inspector: makeRenderer())
        report["encodeResources"] = resources
        report["acceleratedFrames"] = accelerated?.converted ?? 0
        report["fallbackFrames"] = accelerated?.fallbackFrames ?? 0
        return report
    }

    // Exercise a packet with unequal frame sizes even on systems that emit one frame per packet.
    static func checkGroupedFrames() throws {
        let sizes = [11, 17]
        var packet: CMSampleBuffer?
        guard CMSampleBufferCreate(allocator: nil, dataBuffer: nil, dataReady: false,
            makeDataReadyCallback: nil, refcon: nil, formatDescription: nil,
            sampleCount: sizes.count, sampleTimingEntryCount: 0, sampleTimingArray: nil,
            sampleSizeEntryCount: sizes.count, sampleSizeArray: sizes, sampleBufferOut: &packet) == noErr,
            let packet else { throw Failure.encoding }
        var observed = [Int]()
        try TrackReader.visitFrames(packet) { _, size, _ in observed.append(size) }
        guard observed == sizes else { throw Failure.encoding }
    }

    // Start midway through a synthetic scene, then change scene and cadence.
    static func fixture() throws {
        let archive = FrameArchive()
        var hash = SHA256()
        for i in 0..<12 {
            let sample = try Source(scene: .scroll, width: 320, yuv: true).make(i, hash: &hash)
            guard let buffer = sample.image.pixelBuffer else { throw Failure.invalid }
            let marker = i < 5 ? 0xaa : 0xd4
            try withBytes(buffer, []) { base, row in
                for y in 0..<16 {
                    let bits = y < 2 ? 150 : (y >= 14 ? 105 : marker)
                    for x in 0..<8 {
                        let value: UInt8 = (bits & (128 >> x)) != 0 ? 16 : 235
                        let offset = y * row + x * 4
                        base.storeBytes(of: value, toByteOffset: offset+1, as: UInt8.self)
                        base.storeBytes(of: value, toByteOffset: offset+3, as: UInt8.self)
                    }
                }
            }
            let time = CMTime(value: Int64(900 + i + (i >= 5 ? 1 : 0)), timescale: 60)
            try archive.append(VideoFrame(image: CIImage(cvPixelBuffer: buffer), time: time, received: 0, subtype: sample.subtype))
        }
    }
}
