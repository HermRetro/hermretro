import AVFoundation
import CryptoKit
import VideoToolbox

// Only the offline executable accepts a trial profile. Ordinary matched replay
// passes the writer settings through unchanged.
struct ReplayProfile {
    let interval: Int
    let bitrate: Int
    let hardware: Bool

    init(_ args: [String]) throws {
        guard args.count == 3, let interval = Int(args[0]), [30, 60, 120].contains(interval),
              let bitrate = Int(args[1]), (1_000_000...8_000_000).contains(bitrate),
              ["auto", "hardware"].contains(args[2]) else { throw Failure.invalid }
        self.interval = interval
        self.bitrate = bitrate
        hardware = args[2] == "hardware"
    }

    func verify(_ settings: Message?) throws {
        let compression = settings?[AVVideoCompressionPropertiesKey] as? Message
        let spec = settings?[AVVideoEncoderSpecificationKey] as? Message
        let required = spec?[kVTVideoEncoderSpecification_RequireHardwareAcceleratedVideoEncoder as String] as? Bool
        guard compression?[AVVideoMaxKeyFrameIntervalKey] as? Int == interval,
              compression?[AVVideoAverageBitRateKey] as? Int == bitrate, (required ?? false) == hardware
        else { throw Failure("REPLAY_PROFILE", "Writer settings differ from the requested trial.") }
    }

    func apply(to settings: inout Message) throws {
        guard var compression = settings[AVVideoCompressionPropertiesKey] as? Message else { throw Failure.invalid }
        compression[AVVideoMaxKeyFrameIntervalKey] = interval
        compression[AVVideoAverageBitRateKey] = bitrate
        settings[AVVideoCompressionPropertiesKey] = compression
        if hardware {
            settings[AVVideoEncoderSpecificationKey] = [
                kVTVideoEncoderSpecification_RequireHardwareAcceleratedVideoEncoder as String: true
            ]
        }
    }
}

// The writer owns each surface after append. Keep only a digest of sampled
// active rows so the later pixel inspection can prove it reproduced that input.
final class ReplayRenderer: MovieRenderer {
    let base: MovieRenderer
    let profile: ReplayProfile?
    let indices: Set<Int>
    var rec709: Bool { base.rec709 }
    private var index = 0
    private(set) var digests = [Int: SHA256.Digest]()

    init(_ base: MovieRenderer, _ profile: ReplayProfile?, _ indices: Set<Int>) {
        self.base = base
        self.profile = profile
        self.indices = indices
    }

    static func digest(_ buffer: CVPixelBuffer) throws -> SHA256.Digest {
        var hash = SHA256()
        let bytes = CVPixelBufferGetWidth(buffer) * 4
        try withBytes(buffer, .readOnly) { base, stride in
            for y in 0..<CVPixelBufferGetHeight(buffer) {
                hash.update(bufferPointer: UnsafeRawBufferPointer(start: base + stride * y, count: bytes))
            }
        }
        return hash.finalize()
    }

    func render(_ frame: VideoFrame, into output: CVPixelBuffer) throws {
        try base.render(frame, into: output)
        if indices.contains(index) { digests[index] = try Self.digest(output) }
        index += 1
    }
}
