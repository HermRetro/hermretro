"""Slice named sprite frames on demand without reserving every source frame in VRAM."""

from PIL import Image

from ..compiler.contract import number
from .metasprites import MAX_HEIGHT, MAX_WIDTH


class SpriteFrames:
    """Grid and packed sheets share one snapshot and cache poses in first-use order."""

    def __init__(self, art, name, source, colors):
        self.art = art
        self.name = name
        self.colors = art.colors(colors)
        self.loaded = {}
        if isinstance(source, Image.Image):
            self.image = self._snapshot(source)
        else:
            with Image.open(source) as image:
                self.image = self._snapshot(image)

    def _snapshot(self, image):
        if not 0 < image.width <= 4096 or not 0 < image.height <= 4096:
            raise ValueError(f"{self.name}: use a sprite sheet up to 4096 pixels per side")
        return image.copy()

    def __len__(self):
        return self.total

    def __getitem__(self, index):
        if isinstance(index, slice):
            frames = range(self.total)[index]
            if len(frames) > 255:
                raise ValueError(f"{self.name}: select at most 255 sheet frames")
            return [self[frame] for frame in frames]
        if type(index) is not int:
            raise TypeError(f"{self.name}: choose an integer frame or a slice")
        if index < 0:
            index += self.total
        if not 0 <= index < self.total:
            raise IndexError(f"{self.name}: choose a sheet frame from 0 to {self.total - 1}")
        if index not in self.loaded:
            if len(self.loaded) == 255:
                raise ValueError(f"{self.name}: select at most 255 sheet frames")
            self.loaded[index] = self._pose(index, f"{self.name}_{index}")
        return self.loaded[index]


class Sheet(SpriteFrames):
    def __init__(self, art, name, source, width, height, colors):
        self.width = number(width, 1, MAX_WIDTH, "frame width")
        self.height = number(height if height is not None else art.height, 1, MAX_HEIGHT, "frame height")
        super().__init__(art, name, source, colors)
        if self.image.width % self.width or self.image.height % self.height:
            raise ValueError(f"{name}: frame size {self.width}x{self.height} does not divide the sheet")
        self.columns = self.image.width // self.width
        self.total = self.columns * (self.image.height // self.height)

    def _pose(self, index, name):
        x, y = index % self.columns * self.width, index // self.columns * self.height
        piece = self.image.crop((x, y, x + self.width, y + self.height))
        return self.art.sprite(name, piece, self.colors)

    def select(self, frames):
        if frames is None:
            if self.total > 255:
                raise ValueError(
                    f"{self.name} has {self.total} sheet frames. Use lazy=True or pick up to 255 with frames=[0,2,...]"
                )
            frames = range(self.total)
        if not isinstance(frames, (list, tuple, range)):
            raise ValueError("Choose sheet frames with a list of zero-based frame numbers")
        number(len(frames), 1, 255, "selected sheet frames")
        for frame in frames:
            number(frame, 0, self.total - 1, f"{self.name} sheet frame")
        if len(set(frames)) < len(frames):
            raise ValueError("Select each frame once and repeat the pose in your animation")
        return [self[frame] for frame in frames]
