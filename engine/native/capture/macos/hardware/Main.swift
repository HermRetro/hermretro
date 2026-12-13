import Foundation

@main
enum Hardware {
    static func main() throws {
        guard Array(CommandLine.arguments.dropFirst()) == ["--stdio"] else { exit(2) }
        umask(0o077)
        let transport = Transport()
        transport.run(try Session(transport, devices: DeviceDiscovery(), stream: CaptureSession.init))
    }
}
