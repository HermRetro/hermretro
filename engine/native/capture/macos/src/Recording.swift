import AVFoundation

enum Sample {
    case video(VideoFrame)
    case audio(CMSampleBuffer)
    var isVideo: Bool { if case .video = self { return true }; return false }
}

// A bounded worker protects both the capture callbacks and the protocol queue
// from slow encoders. The lock guards admission and the public counter snapshot.
final class Recording {
    #if SYNTHETIC_CAPTURE
    private let clockScale = Synthetic.clockScale

    // Test sources can wait without losing data. Check the writer only between
    // samples, while the admission lock keeps the worker idle.
    var readyForGeneratedPair: Bool {
        lock.lock()
        defer { lock.unlock() }
        return !finishing && queued == 0 && movie.readyForGeneratedPair
    }
    #else
    private let clockScale = 1
    #endif
    private let files: SessionFiles
    private let id: String
    private let duration: Int
    private let movie: Movie
    private let started: Double
    private let timer = DispatchSource.makeTimerSource(queue: .main)
    private let deadline: Int
    private let worker = DispatchQueue(label: "capture.recording", qos: .userInitiated)
    private let lock = NSLock()
    private var queued = 0, videoCount = 0, audioCount = 0, lostVideo = 0, lostAudio = 0
    private var elapsed = 0.0, target = 0.0
    private var finishing = false
    private var ended = false // worker only
    private var first: (() -> Void)?
    private var stop: ((String) -> Void)?

    init(_ files: SessionFiles, _ id: String, _ duration: Int, image: CGImage, sound: AudioFormat?,
         renderer: MovieRenderer = CoreImageRenderer()) throws {
        self.files = files
        self.id = id
        self.duration = duration
        movie = try Movie(url: files.newFile("mp4"), width: image.width, height: image.height,
                          sound: sound, durationMs: duration, renderer: renderer)
        started = uptime()
        deadline = Int(Date().timeIntervalSince1970 * 1000) + duration * clockScale
    }

    func start(first: @escaping () -> Void, _ finish: @escaping (String) -> Void) {
        self.first = first
        stop = finish
        timer.setEventHandler { finish("duration") }
        timer.schedule(deadline: .now() + .milliseconds(duration * clockScale))
        timer.activate()
    }

    func sourceDrop() {
        lock.lock()
        if !finishing { lostVideo += 1 }
        lock.unlock()
    }

    // Caller holds the admission lock. Count already admitted work even
    // when the worker drains after the input cutoff.
    private func countDrop(_ sample: Sample) {
        if sample.isVideo { lostVideo += 1 } else { lostAudio += 1 }
    }

    func submit(_ sample: Sample) {
        lock.lock()
        guard !finishing else { lock.unlock(); return }
        guard queued < 12 else {
            countDrop(sample)
            lock.unlock()
            return
        }
        queued += 1
        worker.async {
            autoreleasepool { self.write(sample) }
            self.lock.lock()
            self.queued -= 1
            self.lock.unlock()
        }
        lock.unlock()
    }

    private func write(_ sample: Sample) {
        guard !ended else { return }
        do {
            let accepted: Bool
            switch sample {
            case .video(let frame): accepted = try movie.append(frame)
            case .audio(let buffer): accepted = try movie.append(buffer)
            }
            lock.lock()
            if !accepted { countDrop(sample) }
            let initial = videoCount == 0 && movie.videoSamples > 0
            videoCount = movie.videoSamples
            audioCount = movie.audioSamples
            elapsed = movie.elapsed.seconds * 1000
            lock.unlock()
            if initial { DispatchQueue.main.async { self.first?() } }
            if sample.isVideo && movie.videoSamples % 15 == 0 {
                let size = try movie.url.resourceValues(forKeys: [.fileSizeKey]).fileSize ?? 0
                if size >= Limits.recording - (2 << 20) {
                    ended = true
                    DispatchQueue.main.async { self.stop?("limit") }
                }
            }
        } catch {
            ended = true
            DispatchQueue.main.async { self.stop?("error") }
        }
    }

    var status: Message {
        lock.lock()
        defer { lock.unlock() }
        return ["captureId": id, "state": finishing ? "finishing" : "recording", "requestedDurationMs": duration,
                "durationMs": elapsed, "deadlineUnixMs": deadline, "videoSamples": videoCount,
                "audioSamples": audioCount, "droppedVideoSamples": lostVideo, "droppedAudioSamples": lostAudio]
    }

    func finish(_ reason: String, completed: @escaping (Message) -> Void) {
        timer.cancel()
        first = nil
        stop = nil
        lock.lock()
        finishing = true
        target = (reason == "duration" ? Double(duration) : min(Double(duration), (uptime() - started) / Double(clockScale))) / 1000
        lock.unlock()
        worker.async {
            self.movie.finish { written in
                self.worker.async {
                    let receipt = self.finalize(reason, written: written)
                    DispatchQueue.main.async { completed(receipt) }
                }
            }
        }
    }

    private func finalize(_ reason: String, written: Bool) -> Message {
        var result = status
        result.removeValue(forKey: "deadlineUnixMs")
        result["format"] = "mp4"
        result["reason"] = reason
        do {
            guard written else { throw Failure.encoding }
            result.merge(try files.receipt(movie.url, limit: Limits.recording)) { _, new in new }
            result["droppedAudioSamples"] = lostAudio + movie.skippedAudio
            let partial = ended || reason == "error" || !movie.covers(target)
            result["state"] = partial ? "partial" : "complete"
            result["error"] = partial ? Failure.encoding.payload as Any : NSNull()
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
