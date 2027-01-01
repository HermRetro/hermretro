"""Short mono effects. One frame is one 32-sample period of the wave channel."""

from io import BytesIO
import wave

from .encoding import tokens
from .instruments import FPS, SongError


def read_samples(source):
    if isinstance(source, bytes):
        if not 1 <= len(source) <= 32 * 120:
            raise SongError("Supply 1–3840 unsigned 8-bit samples at 1911 Hz")
        return source
    try:
        with wave.open(source if isinstance(source, BytesIO) else str(source), "rb") as audio:
            rate, count, width = audio.getframerate(), audio.getnframes(), audio.getsampwidth()
            if audio.getnchannels() != 1 or width not in (1, 2) or not 1 <= rate <= 192000:
                raise SongError("Use mono 8-bit or 16-bit PCM WAV")
            if not 1 <= count <= rate * 2:
                raise SongError("Trim the sample to at most two seconds")
            data = audio.readframes(count)
    except (wave.Error, EOFError) as error:
        raise SongError(f"{source}: use uncompressed PCM WAV") from error
    if len(data) != count * width:
        raise SongError(f"{source}: incomplete WAV")
    if width == 2:
        data = bytes(b ^ 128 for b in data[1::2])
    length = max(1, round(count * FPS * 32 / rate))
    # Average complete input intervals when reducing the sample rate.
    result = bytearray()
    for i in range(length):
        a = count * i // length
        b = max(a + 1, count * (i + 1) // length)
        result.append(sum(data[a:b]) // (b - a))
    return bytes(result)


def encode(data):
    period = 2048 - round(65536 / FPS)
    writes = {}
    for i in range(0, len(data), 32):
        samples = data[i : i + 32].ljust(32, b"\x80")
        shape = "".join(f"{value >> 4:x}" for value in samples)
        writes[i // 32] = [("wave", shape), {2: 0x20, 3: period & 255, 4: 0x80 | (period >> 8)}]
    frames = len(writes)
    writes[frames] = [{2: 0}]
    return tokens(writes, 0, frames + 1), frames
