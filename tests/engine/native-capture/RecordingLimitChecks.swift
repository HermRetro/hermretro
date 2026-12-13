import Foundation

// Reuse one URL across successive checks, as the recording worker does.
func checkRecordingLimit() throws {
    let files = try SessionFiles()
    let url = files.newFile("mp4")
    try Data([0]).write(to: url)
    let handle = try FileHandle(forWritingTo: url)
    var limit = RecordingLimit(stopAt: 64)
    let start = uptime()
    try handle.truncate(atOffset: 63)
    guard try !limit.reached(url, frames: 15, now: start) else { throw Failure.encoding }
    try handle.truncate(atOffset: 64)
    guard try limit.reached(url, frames: 30, now: start + 10),
        try limit.reached(url, frames: 30, now: start + 260),
        try files.receipt(url, limit: 64)["bytes"] as? Int == 64 else { throw Failure.encoding }
    try handle.truncate(atOffset: 65)
    guard (try? files.receipt(url, limit: 64)) == nil else { throw Failure.encoding }
    try handle.close()
    try FileManager.default.removeItem(at: url)
    guard (try? limit.reached(url, frames: 45, now: start + 270)) == nil else { throw Failure.encoding }
    try FileManager.default.removeItem(at: files.directory)
}
