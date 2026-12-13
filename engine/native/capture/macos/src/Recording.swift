import AVFoundation

// The generated source can retry the exact same sample when the encoder applies backpressure.
final class Recording {
    private let files: SessionFiles
    private let source: FrameSource.Type
    private let id: String
    private let duration: Int
    private let audio: Bool
    private let movie: Movie
    private let timer = DispatchSource.makeTimerSource(queue: .main)
    private let deadline: Int

    init(_ files: SessionFiles, _ source: FrameSource.Type, _ id: String, _ duration: Int, audio: Bool) throws {
        self.files = files
        self.source = source
        self.id = id
        self.duration = duration
        self.audio = audio
        movie = try Movie(url: files.newFile("mp4"), width: source.width * 8,
                          height: source.height * 8, withAudio: audio)
        deadline = Int(Date().timeIntervalSince1970 * 1000) + duration
    }

    private var time: CMTime {
        CMTime(value: Int64(movie.videoSamples), timescale: Int32(source.fps))
    }

    func start(first: @escaping () -> Void, _ finish: @escaping (String) -> Void) {
        let start = uptime()
        timer.setEventHandler { [weak self] in
            autoreleasepool { self?.tick(start, first, finish) }
        }
        timer.schedule(deadline: .now(), repeating: .milliseconds(10))
        timer.activate()
    }

    private func tick(_ start: Double, _ first: () -> Void, _ finish: (String) -> Void) {
        let elapsed = uptime() - start
        if elapsed >= Double(duration + 1000) { return finish("error") }
        if time.seconds * 1000 >= Double(duration) {
            if elapsed >= Double(duration) { finish("duration") }
            return
        }
        guard time.seconds * 1000 <= elapsed, movie.ready else { return }
        let index = movie.videoSamples
        do {
            try movie.append(source.frame(index), pts: time, sound: audio ? source.tone(index) : nil)
            if index == 0 { first() }
        } catch { finish("error") }
    }

    var status: Message {
        ["captureId": id, "state": "recording", "requestedDurationMs": duration,
         "durationMs": time.seconds * 1000, "deadlineUnixMs": deadline,
         "videoSamples": movie.videoSamples, "audioSamples": movie.audioSamples,
         "droppedVideoSamples": 0, "droppedAudioSamples": 0]
    }

    func finish(_ reason: String) -> Message {
        timer.cancel()
        var result = status
        result.removeValue(forKey: "deadlineUnixMs")
        result["format"] = "mp4"
        result["reason"] = reason
        let continuing = reason == "duration" || reason == "stop"
        result["devicesReleased"] = ["close", "disconnect", "eof"].contains(reason)
        result["streamContinues"] = continuing
        do {
            guard reason != "error" else { throw Failure.encoding }
            try movie.finish(at: time)
            result.merge(try files.receipt(movie.url, limit: Limits.recording)) { _, new in new }
            result["state"] = "complete"
            result["error"] = NSNull()
        } catch {
            result["state"] = "failed"
            result["error"] = Failure.encoding.payload
            result["bytes"] = 0
            result["basename"] = NSNull()
            result["sha256"] = NSNull()
        }
        return result
    }
}
