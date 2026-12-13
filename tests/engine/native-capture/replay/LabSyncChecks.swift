import Foundation

func checkLabSync() throws {
    var sync = LabSync()
    func frame(_ time: Double, _ light: UInt8, marker: UInt8 = 0xf0) {
        sync.observe(at: time) { x, y in
            if y >= 8 { return light }
            let row: UInt8 = y == 0 ? 150 : (y == 7 ? 105 : marker)
            return row & (128 >> x) == 0 ? 235 : 16
        }
    }
    frame(0, 235) // entry
    frame(0.1, 16)
    frame(0.2, 235) // gap
    frame(0.3, 16)
    frame(0.316, 235, marker: 0xf2) // mixed marker
    guard sync.report == nil else { throw Failure.encoding }
    for i in 1...5 {
        frame(Double(i) - 1.0/60, 16)
        frame(Double(i), 120)
        frame(Double(i) + 1.0/60, 235)
    }

    // Packet timestamps include the initial MP4 edit and gaps between test windows.
    // Sample indices alone cannot recover the offsets. Split each tone across packets.
    func burst(_ start: Double, hz: Double, side: Int, gap: Double = 0) {
        let rate = 44100.0
        for part in 0..<5 {
            var pcm = [Int16](repeating: 0, count: 2048)
            for i in 0..<1024 {
                let n = part * 1024 + i
                if n < 3700 { pcm[2*i+side] = sin(Double(n) * 2 * .pi * hz / rate) >= 0 ? 800 : -800 }
            }
            sync.audio(pcm, at: start + Double(part * 1024) / rate + (part >= 2 ? gap : 0), rate: rate)
        }
    }
    burst(0.970, hz: 1024, side: 0)
    burst(2.000, hz: 512, side: 0)
    burst(3.020, hz: 1024, side: 1)
    burst(4.000, hz: 1024, side: 0, gap: 0.015)
    burst(5.250, hz: 1024, side: 1)
    guard let report = sync.report, JSONSerialization.isValidJSONObject(report),
          let offsets = report["audioMinusVideoMs"] as? [Double?], offsets.count == 5,
          let first = offsets[0], abs(first + 30) < 0.001,
          let third = offsets[2], abs(third - 20) < 0.001,
          offsets[1] == nil, offsets[3] == nil, offsets[4] == nil,
          let median = report["medianMs"] as? Double, abs(median + 5) < 0.001
    else { throw Failure.encoding }
}
