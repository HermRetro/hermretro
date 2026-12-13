import AVFoundation

// A generated source implements this interface in the development target.
protocol FrameSource {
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
    let source: FrameSource.Type?
    let devices: DeviceProvider
    private var inventory: Inventory?
    private var selection: Message?
    private var connection = ""
    private var latest: (url: URL, info: Message)?
    private var lease: String?
    private var frameID = 0
    private var screenshots = 0
    private var recordings = Set<String>()
    private var recording: Recording?
    private var receipt: Message?

    init(_ transport: Transport, devices: DeviceProvider, source: FrameSource.Type? = nil) throws {
        files = try SessionFiles()
        self.transport = transport
        self.source = source
        self.devices = devices
        devices.observe { [weak self] _ in self?.inventory = nil }
    }

    func authorize(_ request: Message, completed: @escaping (Message) -> Void) throws {
        try request.requireKeys("media")
        guard let media = request["media"] as? String, ["video", "audio"].contains(media)
        else { throw Failure.invalid }
        devices.request(media) { [weak self] in
            guard let self else { return }
            completed(self.status())
        }
    }

    private func connect(_ request: Message) throws {
        guard selection == nil, let inventory else { throw Failure.invalid }
        let chosen = try inventory.select(request, using: devices)
        guard source != nil else { throw Failure("UNAVAILABLE", "Live capture is unavailable in this build.") }
        connection = uuid()
        try preview()
        selection = chosen.description
    }

    private func preview() throws {
        guard let source, lease == nil else { return }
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
                              "permissions": devices.permissions, "lastError": NSNull(), "source": NSNull(),
                              "selection": selection as Any, "latestFrame": latest?.info as Any,
                              "recording": current as Any]
        if let source, let latest {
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
            let current = try Inventory(devices.discover())
            inventory = current
            return current.describe(devices.permissions)
        case "clock":
            try request.requireKeys()
            return ["clock": "system-uptime", "uptimeMs": uptime()]
        case "permission_status":
            try request.requireKeys()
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
            guard let source, let latest, screenshots < Limits.screenshots else { throw Failure.invalid }
            let (_, info) = try files.image(source.frame(frameID), png: true)
            screenshots += 1
            return latest.info.merging(info) { _, new in new }
        case "start_recording":
            try request.requireKeys("captureId", "durationMs")
            let id = try request.identifier("captureId"), duration = try request.integer("durationMs")
            guard let source, let selection, recording == nil, recordings.count < Limits.recordings,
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
    }

    func close(reason: String) -> Never {
        if reason == "eof" {
            do { try disconnect(reason) } catch { transport.fatal() }
        }
        transport.send(transport.identified(["event": "closed", "devicesReleased": true]))
        exit(0)
    }
}
