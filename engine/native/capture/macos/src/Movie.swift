import AVFoundation
import CoreImage

// Only the recording worker touches the writer. Both tracks share the video
// origin on the capture session clock, even if their callbacks arrive apart.
final class Movie {
    let url: URL
    private let writer: AVAssetWriter
    private let video: AVAssetWriterInput
    private let pixels: AVAssetWriterInputPixelBufferAdaptor
    private let audio: AVAssetWriterInput?
    private let sound: AudioFormat?
    private let size: CGSize
    private let context = CIContext(options: [.cacheIntermediates: false])
    private var origin: CMTime?
    private var lastVideo: CMTime?
    private var lastAudio: CMTime?
    private var interval = CMTime(value: 1, timescale: 60)
    private(set) var videoSamples = 0
    private(set) var audioSamples = 0
    private let duration: CMTime

    init(url: URL, width: Int, height: Int, sound: AudioFormat?, durationMs: Int) throws {
        self.url = url
        self.sound = sound
        size = CGSize(width: width, height: height)
        duration = CMTime(value: Int64(durationMs), timescale: 1000)
        writer = try AVAssetWriter(outputURL: url, fileType: .mp4)
        // Reserve ten percent for container overhead and bitrate variation.
        let budget = Int(Double(Limits.recording) * 7200 / Double(durationMs))
        let audioRate = sound == nil ? 0 : 128000
        video = AVAssetWriterInput(mediaType: .video, outputSettings: [
            AVVideoCodecKey: AVVideoCodecType.h264, AVVideoWidthKey: width * 8, AVVideoHeightKey: height * 8,
            AVVideoCompressionPropertiesKey: [AVVideoAllowFrameReorderingKey: false,
                                             AVVideoAverageBitRateKey: min(8_000_000, budget - audioRate)] as Message,
        ])
        video.expectsMediaDataInRealTime = true
        pixels = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: video, sourcePixelBufferAttributes: [
            kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
            kCVPixelBufferWidthKey as String: width * 8, kCVPixelBufferHeightKey as String: height * 8,
        ])
        guard writer.canAdd(video) else { throw Failure.encoding }
        writer.add(video)
        if let sound {
            let input = AVAssetWriterInput(mediaType: .audio, outputSettings: [
                AVFormatIDKey: kAudioFormatMPEG4AAC, AVNumberOfChannelsKey: sound.channels,
                AVSampleRateKey: sound.rate, AVEncoderBitRateKey: audioRate,
            ])
            input.expectsMediaDataInRealTime = true
            guard writer.canAdd(input) else { throw Failure.encoding }
            writer.add(input)
            audio = input
        } else { audio = nil }
        guard writer.startWriting() else { throw Failure.encoding }
    }

    var elapsed: CMTime {
        guard let origin, let lastVideo else { return .zero }
        return CMTimeMinimum(lastVideo - origin + interval, duration)
    }

    func append(_ frame: VideoFrame) throws -> Bool {
        guard writer.status == .writing, frame.image.extent.size == size else { throw Failure.encoding }
        let pts = frame.time
        if origin == nil {
            writer.startSession(atSourceTime: pts)
            origin = pts
        }
        guard let origin, pts - origin < duration else { return true }
        guard video.isReadyForMoreMediaData, lastVideo.map({ pts > $0 }) ?? true else { return false }
        var buffer: CVPixelBuffer?
        guard let pool = pixels.pixelBufferPool,
            CVPixelBufferPoolCreatePixelBuffer(nil, pool, &buffer) == kCVReturnSuccess, let buffer
        else { throw Failure.encoding }
        let scaled = frame.image.samplingNearest().transformed(by: CGAffineTransform(scaleX: 8, y: 8))
        context.render(scaled, to: buffer)
        guard pixels.append(buffer, withPresentationTime: pts) else { throw Failure.encoding }
        if let lastVideo { interval = CMTimeMinimum(pts - lastVideo, CMTime(value: 1, timescale: 10)) }
        lastVideo = pts
        videoSamples += 1
        return true
    }

    func append(_ sample: CMSampleBuffer) throws -> Bool {
        guard let audio, AudioFormat(sample) == sound, writer.status == .writing else { throw Failure.encoding }
        let pts = sample.presentationTimeStamp
        guard let origin, pts >= origin, pts - origin < duration else { return true }
        guard audio.isReadyForMoreMediaData, lastAudio.map({ pts > $0 }) ?? true else { return false }
        guard audio.append(sample) else { throw Failure.encoding }
        lastAudio = pts
        audioSamples += 1
        return true
    }

    func finish() throws {
        guard writer.status == .writing, let origin, videoSamples > 0 else {
            if writer.status == .writing { writer.cancelWriting() }
            throw Failure.encoding
        }
        writer.endSession(atSourceTime: origin + elapsed)
        video.markAsFinished()
        audio?.markAsFinished()
        let done = DispatchSemaphore(value: 0)
        writer.finishWriting { done.signal() }
        guard done.wait(timeout: .now() + 3) == .success, writer.status == .completed else {
            throw Failure.encoding
        }
    }
}
