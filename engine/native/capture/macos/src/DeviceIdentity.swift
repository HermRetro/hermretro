import Foundation

// The AVFoundation UVC identifier must agree with an actual USB registry entry.
// Treat unknown ID layouts as unsupported, never infer a device from its name alone.
struct USBIdentity {
    let location: UInt32
    let vendor: UInt16
    let product: UInt16
    let instance: UInt64

    func matches(id: String, label: String) -> Bool {
        let player = Int(product) - 0x0100
        guard location != 0, vendor == 0x374e, (1...99).contains(player),
            label == String(format: "Chromatic - Player %02d", player)
        else { return false }
        return id.lowercased() == String(format: "0x%08x%04x%04x", location, vendor, product)
    }
}
