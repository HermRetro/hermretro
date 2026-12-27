// The MP4 headers read by the rolling buffer, with the picture bytes named for the test.
const box = (name, body = '') => {
  const bytes = Buffer.concat([Buffer.from(`....${name}`), Buffer.from(body)])
  bytes.writeUInt32BE(bytes.length)
  return bytes
}
const words = (...values) => {
  const data = Buffer.alloc(values.length * 4)
  values.forEach((value, at) => data.writeUInt32BE(value, at * 4))
  return data
}
const track = box('trak', Buffer.concat([
  box('tkhd', words(0x01000003, 0, 0, 0, 0, 1)),
  box('mdia', Buffer.concat([box('mdhd', words(0x01000000, 0, 0, 0, 0, 1000)), box('hdlr', Buffer.concat([words(0, 0), Buffer.from('vide')]))]))
]))
export const HEADER = Buffer.concat([box('ftyp', 'isom'), box('moov', track)])
const pictures = (at, key, body, durations) => Buffer.concat([
  box('moof', box('traf', Buffer.concat([
    box('tfhd', words(0x20020, 1, 0x1010000)), box('tfdt', words(0x01000000, 0, at)),
    box('trun', words(0x01000305, durations.length, 104 + 8 * durations.length, key ? 0x2000000 : 0x1010000,
      ...durations.flatMap(duration => [duration, 2])))
  ]))),
  box('mdat', body)
])

export const second = (number, key = true, body = `second ${number}`) => pictures(number * 1000, key, body, [500, 500])
export const replay = text => Buffer.concat([HEADER, second(0, true, text)])

// The flush guessed 33 ms for the lone picture. Its predecessor actually lasted only 17 ms.
export const finalPictures = [pictures(30_941, true, 'prior', [17, 17]), pictures(30_975, false, 'last', [33])]

// One picture follows a stall and the next fragment arrives 17 ms later.
export const stalledPictures = [
  pictures(30_000, true, 'prior', [500, 500]),
  pictures(30_800, false, 'alone', [33]),
  pictures(30_817, false, 'next', [17, 17])
]
