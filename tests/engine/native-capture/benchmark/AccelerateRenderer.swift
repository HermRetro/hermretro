import Accelerate
import CoreImage

// Only for the generated, video-range BT.601 fixture. Never infer color
// metadata or chroma siting for a physical device from this experiment.
final class AccelerateRenderer: MovieRenderer {
    private var conversion = vImage_YpCbCrToARGB()
    private let scratch: CVPixelBuffer

    init() throws {
        scratch = try surface(320, 288)
        var range = vImage_YpCbCrPixelRange(Yp_bias: 16, CbCr_bias: 128, YpRangeMax: 235, CbCrRangeMax: 240,
                                           YpMax: 235, YpMin: 16, CbCrMax: 240, CbCrMin: 16)
        guard vImageConvert_YpCbCrToARGB_GenerateConversion(kvImage_YpCbCrToARGBMatrix_ITU_R_601_4, &range, &conversion,
            kvImage422CbYpCrYp8, kvImageARGB8888, 0) == kvImageNoError else { throw Failure.encoding }
    }

    func render(_ frame: VideoFrame, into output: CVPixelBuffer) throws {
        guard let source = frame.image.pixelBuffer, CVPixelBufferGetWidth(source) == 320,
            CVPixelBufferGetHeight(source) == 288, CVPixelBufferGetPixelFormatType(source) == kCVPixelFormatType_422YpCbCr8
        else { throw Failure.encoding }
        try withBytes(source, .readOnly) { input, inputStride in
            try withBytes(scratch, []) { output, outputStride in
                var src = vImage_Buffer(data: input, height: 288, width: 320, rowBytes: inputStride)
                var dst = vImage_Buffer(data: output, height: 288, width: 320, rowBytes: outputStride)
                guard vImageConvert_422CbYpCrYp8ToARGB8888(&src, &dst, &conversion, [3, 2, 1, 0], 255, 0) == kvImageNoError
                else { throw Failure.encoding }
            }
        }
        try PixelScaler.expand(scratch, into: output)
    }
}
