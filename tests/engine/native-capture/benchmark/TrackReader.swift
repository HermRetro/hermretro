import AVFoundation

struct TrackReader {
    let asset: AVAsset

    func read(_ track: AVAssetTrack, settings: Message?,
              visit: (CMSampleBuffer, Int) throws -> Void) throws -> Int {
        let reader = try AVAssetReader(asset: asset)
        let output = AVAssetReaderTrackOutput(track: track, outputSettings: settings)
        output.alwaysCopiesSampleData = false
        guard reader.canAdd(output) else { throw Failure.encoding }
        reader.add(output)
        guard reader.startReading() else { throw Failure.encoding }
        var count = 0
        while let packet = output.copyNextSampleBuffer() {
            // AVAssetReader also emits empty timing markers around compressed samples.
            if packet.numSamples == 0 { continue }
            try autoreleasepool { try visit(packet, count) }
            count += packet.numSamples
        }
        guard reader.status == .completed else { throw Failure.encoding }
        return count
    }

    func videoPackets(_ track: AVAssetTrack, expected: Int) throws -> (sizes: [Int], sync: [Int]) {
        var sizes: [Int] = [], sync: [Int] = []
        let count = try read(track, settings: nil) { packet, index in
            guard packet.numSamples <= expected - index else { throw Failure.encoding }
            try Self.visitFrames(packet) { offset, size, keyframe in
                sizes.append(size)
                if keyframe { sync.append(index + offset) }
            }
        }
        guard count == expected else { throw Failure.encoding }
        return (sizes, sync)
    }

    static func visitFrames(_ packet: CMSampleBuffer, visit: (Int, Int, Bool) -> Void) throws {
        let flags = CMSampleBufferGetSampleAttachmentsArray(packet, createIfNecessary: true) as? [Message]
        guard let flags, flags.count == packet.numSamples else { throw Failure.encoding }
        for (offset, flag) in flags.enumerated() {
            let size = CMSampleBufferGetSampleSize(packet, at: offset)
            guard size > 0 else { throw Failure.encoding }
            visit(offset, size, flag[kCMSampleAttachmentKey_NotSync as String] as? Bool != true)
        }
    }
}
