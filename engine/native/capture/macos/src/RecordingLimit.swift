import Foundation

// Worker only. Leave room for buffered media and MP4 tables. This is an
// early stop, never a substitute for counting the finalized file's bytes.
struct RecordingLimit {
    static let threshold = Limits.recording - (2 << 20)
    private let stopAt: Int
    private var checkedFrames = 0
    private var checkedAt = uptime()

    init(stopAt: Int = threshold) {
        self.stopAt = stopAt
    }

    mutating func reached(_ url: URL, frames: Int, now: Double) throws -> Bool {
        // Audio can still be arriving if the video callback stalls.
        guard frames - checkedFrames >= 15 || now - checkedAt >= 250 else { return false }
        checkedFrames = frames
        checkedAt = now
        // URL resource values can stay cached for the lifetime of this queue.
        var info = stat()
        guard url.withUnsafeFileSystemRepresentation({ lstat($0, &info) }) == 0,
            info.st_mode & S_IFMT == S_IFREG, info.st_size >= 0 else { throw Failure.encoding }
        return info.st_size >= stopAt
    }
}
