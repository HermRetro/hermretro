import AVFoundation

// A generated source implements this interface in the development target.
protocol FrameSource {
    static var permissions: Message { get }
    static var video: String { get }
    static var audio: String { get }
    static var label: String { get }
    static var width: Int { get }
    static var height: Int { get }
    static var fps: Int { get }
    static var maxDurationMs: Int { get }
    static func frame(_ index: Int) throws -> CGImage
    static func tone(_ index: Int) throws -> CMSampleBuffer
}

final class Session {
    let files: SessionFiles
    let transport: Transport
    let source: FrameSource.Type
    private var inventory: (id: String, issued: Double)?
    private var selection: Message?
    private var connection = ""
    private var latest: (url: URL, info: Message)?
    private var lease: String?
    private var frameID = 0
    private var screenshots = 0
    private var recordings = Set<String>()
    private var recording: Recording?
    private var receipt: Message?

    init(_ transport: Transport, source: FrameSource.Type) throws {
        files = try SessionFiles()
        self.transport = transport
        self.source = source
    }

    private func list() -> Message {
        let id = uuid()
        inventory = (id, uptime())
        let counts = ["total": 1, "unlabeled": 0, "unsupported": 0, "omitted": 0]
        let format = ["width": source.width, "height": source.height,
                      "minFps": source.fps, "maxFps": source.fps]
        return ["inventoryId": id, "permissions": source.permissions,
                "videoDevices": [["deviceId": source.video, "label": source.label,
                                  "player": "01", "formats": [format]]],
                "audioDevices": [["deviceId": source.audio, "label": source.label, "player": "01"]],
                "counts": ["video": counts, "audio": counts]]
    }

    private func connect(_ request: Message) throws {
        try request.requireKeys("inventoryId", "selection", "previewFps")
        guard selection == nil, let inventory, uptime() - inventory.issued < 60000,
            try request.identifier("inventoryId") == inventory.id,
            (1...60).contains(try request.integer("previewFps")),
            let ids = request["selection"] as? [String: String],
            ids == ["videoDeviceId": source.video] ||
                ids == ["videoDeviceId": source.video, "audioDeviceId": source.audio]
        else { throw Failure.invalid }
        var chosen: Message = ["player": "01", "videoDeviceId": source.video, "videoLabel": source.label]
        if let audio = ids["audioDeviceId"] {
            chosen["audioDeviceId"] = audio
            chosen["audioLabel"] = source.label
        }
        connection = uuid()
        try preview()
        selection = chosen
        self.inventory = nil
    }

    private func preview() throws {
        guard lease == nil else { return }
        if let latest {
            try FileManager.default.removeItem(at: latest.url)
            self.latest = nil
        }
        frameID += 1
        let (url, info) = try files.image(source.frame(frameID), png: false)
        latest = (url, info.merging([
            "connectionId": connection, "frameId": frameID, "sourcePTS": Double(frameID) / Double(source.fps),
        ]) { _, new in new })
    }

    private func status(closed: Bool = false) -> Message {
        let current: Message? = recording?.status ?? receipt
        var value: Message = ["connection": closed ? "closed" : selection == nil ? "disconnected" : "connected",
                              "permissions": source.permissions, "lastError": NSNull(), "source": NSNull(),
                              "selection": selection as Any, "latestFrame": latest?.info as Any,
                              "recording": current as Any]
        if let latest {
            value["source"] = ["width": source.width, "height": source.height,
                               "firstPTS": NSNull(), "lastPTS": latest.info["sourcePTS"] as Any,
                               "videoSamples": frameID, "audioSamples": 0] as Message
        }
        return value
    }

    func handle(_ request: Message) throws -> Message {
        guard let action = request["action"] as? String else { throw Failure.invalid }
        switch action {
        case "list":
            try request.requireKeys()
            return list()
        case "clock":
            try request.requireKeys()
            return ["clock": "system-uptime", "uptimeMs": uptime()]
        case "permission_status":
            try request.requireKeys()
        case "request_permission":
            try request.requireKeys("media")
            guard let media = request["media"] as? String, ["video", "audio"].contains(media)
            else { throw Failure.invalid }
        case "connect":
            try connect(request)
        case "status":
            try request.requireKeys()
            if selection != nil { try preview() }
        case "live_frame":
            try request.requireKeys()
            guard let latest, lease == nil else { throw Failure("NO_VIDEO_FRAME", "No available frame.") }
            let id = uuid()
            lease = id
            return latest.info.merging(["leaseId": id]) { _, new in new }
        case "release_frame":
            try request.requireKeys("leaseId")
            let id = try request.identifier("leaseId")
            guard id == lease else { throw Failure.invalid }
            lease = nil
            return ["leaseId": id, "released": true]
        case "screenshot":
            try request.requireKeys()
            guard let latest, screenshots < Limits.screenshots else { throw Failure.invalid }
            let (_, info) = try files.image(source.frame(frameID), png: true)
            screenshots += 1
            return latest.info.merging(info) { _, new in new }
        case "start_recording":
            try request.requireKeys("captureId", "durationMs")
            let id = try request.identifier("captureId"), duration = try request.integer("durationMs")
            guard let selection, recording == nil, recordings.count < Limits.recordings,
                !recordings.contains(id), (1000...source.maxDurationMs).contains(duration)
            else { throw Failure.invalid }
            let clip = try Recording(files, source, id, duration, audio: selection["audioDeviceId"] != nil)
            recording = clip
            recordings.insert(id)
            receipt = nil
            clip.start(first: { [weak self] in
                guard let self else { return }
                transport.send(["event": "status", "status": transport.identified(status())])
            }) { [weak self] reason in self?.finish(reason) }
        case "stop_recording":
            try request.requireKeys()
            finish("stop")
        case "disconnect", "close":
            try request.requireKeys()
            try disconnect(action)
        default:
            throw Failure.invalid
        }
        return status(closed: action == "close")
    }

    private func finish(_ reason: String) {
        guard let clip = recording else { return }
        recording = nil
        let result = clip.finish(reason)
        receipt = result
        transport.send(transport.identified(["event": "recording_finished", "recording": result]))
    }

    private func disconnect(_ reason: String) throws {
        if reason == "disconnect", lease != nil {
            throw Failure("FRAME_LEASED", "Release the current frame before disconnecting.")
        }
        finish(reason)
        // Final shutdown can race a verified read. The session owner reclaims a leased file after exit.
        if let latest, lease == nil { try FileManager.default.removeItem(at: latest.url) }
        latest = nil
        lease = nil
        selection = nil
        inventory = nil
    }

    func close(reason: String) -> Never {
        if reason == "eof" {
            do { try disconnect(reason) } catch { transport.fatal() }
        }
        transport.send(transport.identified(["event": "closed", "devicesReleased": true]))
        exit(0)
    }
}
