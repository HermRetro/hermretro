import CoreImage

protocol MovieRenderer {
    func render(_ frame: VideoFrame, into output: CVPixelBuffer) throws
}

final class CoreImageRenderer: MovieRenderer {
    private let context = CIContext(options: [.cacheIntermediates: false])

    func render(_ frame: VideoFrame, into output: CVPixelBuffer) throws {
        let scaled = frame.image.samplingNearest().transformed(by: CGAffineTransform(scaleX: 8, y: 8))
        context.render(scaled, to: output)
    }
}

// Confined to one movie worker. Convert at source resolution, then copy the
// exact pixel values. Only the writer pool owns the expanded frames.
final class PixelScaler: MovieRenderer {
    private let context = CIContext(options: [.cacheIntermediates: false])
    private var scratch: CVPixelBuffer?

    func render(_ frame: VideoFrame, into output: CVPixelBuffer) throws {
        let width = CVPixelBufferGetWidth(output) / 8
        let height = CVPixelBufferGetHeight(output) / 8
        guard ChromaticFormat.supports(width, height),
            frame.image.extent == CGRect(x: 0, y: 0, width: width, height: height)
        else { throw Failure.encoding }
        if let source = frame.image.pixelBuffer,
            CVPixelBufferGetPixelFormatType(source) == kCVPixelFormatType_32BGRA {
            return try Self.expand(source, into: output)
        }
        if scratch == nil {
            let attributes = [kCVPixelBufferIOSurfacePropertiesKey: [:] as NSDictionary] as CFDictionary
            guard CVPixelBufferCreate(nil, width, height, kCVPixelFormatType_32BGRA, attributes, &scratch)
                == kCVReturnSuccess else { throw Failure.encoding }
        }
        guard let scratch, CVPixelBufferGetWidth(scratch) == width, CVPixelBufferGetHeight(scratch) == height
        else { throw Failure.encoding }
        context.render(frame.image, to: scratch)
        try Self.expand(scratch, into: output)
    }

    static func expand(_ source: CVPixelBuffer, into output: CVPixelBuffer) throws {
        let width = CVPixelBufferGetWidth(source)
        let height = CVPixelBufferGetHeight(source)
        guard ChromaticFormat.supports(width, height) else { throw Failure.encoding }
        let inputStride = CVPixelBufferGetBytesPerRow(source)
        let outputStride = CVPixelBufferGetBytesPerRow(output)
        let rowBytes = width * 8 * 4
        guard CVPixelBufferGetPixelFormatType(source) == kCVPixelFormatType_32BGRA,
            CVPixelBufferGetPixelFormatType(output) == kCVPixelFormatType_32BGRA,
            CVPixelBufferGetWidth(output) == width * 8, CVPixelBufferGetHeight(output) == height * 8,
            inputStride >= width * 4, outputStride >= rowBytes,
            CVPixelBufferLockBaseAddress(source, .readOnly) == kCVReturnSuccess
        else { throw Failure.encoding }
        defer { CVPixelBufferUnlockBaseAddress(source, .readOnly) }
        guard CVPixelBufferLockBaseAddress(output, []) == kCVReturnSuccess else { throw Failure.encoding }
        defer { CVPixelBufferUnlockBaseAddress(output, []) }
        guard let input = CVPixelBufferGetBaseAddress(source), let dest = CVPixelBufferGetBaseAddress(output)
        else { throw Failure.encoding }
        for y in 0..<height {
            let pixels = input.advanced(by: y * inputStride)
            let row = dest.advanced(by: y * 8 * outputStride)
            for x in 0..<width {
                let color = pixels.loadUnaligned(fromByteOffset: x * 4, as: UInt32.self)
                row.storeBytes(of: SIMD8<UInt32>(repeating: color), toByteOffset: x * 32, as: SIMD8<UInt32>.self)
            }
            for duplicate in 1..<8 {
                row.advanced(by: duplicate * outputStride).copyMemory(from: row, byteCount: rowBytes)
            }
        }
    }
}
