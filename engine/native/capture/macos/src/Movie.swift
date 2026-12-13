import AVFoundation

// Input timestamps are relative to the beginning of this movie.
final class Movie {
    let url: URL
    private let writer: AVAssetWriter
    private let video: AVAssetWriterInput
    private let pixels: AVAssetWriterInputPixelBufferAdaptor
    private let audio: AVAssetWriterInput?
    private(set) var videoSamples = 0
    private(set) var audioSamples = 0

    init(url: URL, width: Int, height: Int, withAudio: Bool) throws {
        self.url = url
        writer = try AVAssetWriter(outputURL: url, fileType: .mp4)
        video = AVAssetWriterInput(mediaType: .video, outputSettings: [
            AVVideoCodecKey: AVVideoCodecType.h264, AVVideoWidthKey: width, AVVideoHeightKey: height,
            AVVideoCompressionPropertiesKey: [AVVideoAllowFrameReorderingKey: false],
        ])
        video.expectsMediaDataInRealTime = true
        pixels = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: video, sourcePixelBufferAttributes: [
            kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
            kCVPixelBufferWidthKey as String: width, kCVPixelBufferHeightKey as String: height,
        ])
        guard writer.canAdd(video) else { throw Failure.encoding }
        writer.add(video)
        if withAudio {
            let input = AVAssetWriterInput(mediaType: .audio, outputSettings: [
                AVFormatIDKey: kAudioFormatMPEG4AAC, AVNumberOfChannelsKey: 1,
                AVSampleRateKey: 48000, AVEncoderBitRateKey: 64000,
            ])
            input.expectsMediaDataInRealTime = true
            guard writer.canAdd(input) else { throw Failure.encoding }
            writer.add(input)
            audio = input
        } else {
            audio = nil
        }
        guard writer.startWriting() else { throw Failure.encoding }
        writer.startSession(atSourceTime: .zero)
    }

    var ready: Bool {
        video.isReadyForMoreMediaData && (audio?.isReadyForMoreMediaData ?? true)
    }

    func append(_ image: CGImage, pts: CMTime, sound: CMSampleBuffer?) throws {
        var buffer: CVPixelBuffer?
        guard let pool = pixels.pixelBufferPool,
            CVPixelBufferPoolCreatePixelBuffer(nil, pool, &buffer) == kCVReturnSuccess,
            let buffer, CVPixelBufferLockBaseAddress(buffer, []) == kCVReturnSuccess
        else { throw Failure.encoding }
        do {
            defer { CVPixelBufferUnlockBaseAddress(buffer, []) }
            let width = CVPixelBufferGetWidth(buffer), height = CVPixelBufferGetHeight(buffer)
            guard let context = CGContext(
                data: CVPixelBufferGetBaseAddress(buffer), width: width, height: height,
                bitsPerComponent: 8, bytesPerRow: CVPixelBufferGetBytesPerRow(buffer),
                space: CGColorSpaceCreateDeviceRGB(),
                bitmapInfo: CGImageAlphaInfo.noneSkipFirst.rawValue | CGBitmapInfo.byteOrder32Little.rawValue
            ) else { throw Failure.encoding }
            context.interpolationQuality = .none
            context.draw(image, in: CGRect(x: 0, y: 0, width: width, height: height))
        }
        guard pixels.append(buffer, withPresentationTime: pts) else { throw Failure.encoding }
        videoSamples += 1
        if let audio {
            guard let sound, audio.append(sound) else { throw Failure.encoding }
            audioSamples += 1
        }
    }

    func finish(at end: CMTime) throws {
        guard writer.status == .writing, videoSamples > 0 else { throw Failure.encoding }
        writer.endSession(atSourceTime: end)
        video.markAsFinished()
        audio?.markAsFinished()
        let done = DispatchSemaphore(value: 0)
        writer.finishWriting { done.signal() }
        guard done.wait(timeout: .now() + 3) == .success, writer.status == .completed else {
            throw Failure.encoding
        }
    }
}
