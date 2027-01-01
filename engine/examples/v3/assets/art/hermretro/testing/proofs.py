"""Video-frame checks. The converter describes each proof for the ROM replay."""

from ..compiler.contract import BUTTONS, number

SCREEN = (0, 0, 160, 144)
MAX_STEP_FIELDS = 16
MAX_STEPS = 16


def box(region):
    if not isinstance(region, (tuple, list)) or len(region) != 4:
        raise ValueError("Give a screen region (x,y,width,height) in pixels")
    x, y, w, h = region
    number(x, 0, 159, "region x")
    number(y, 0, 143, "region y")
    number(w, 1, 160 - x, "region width")
    number(h, 1, 144 - y, "region height")
    return [x, y, w, h]


def unmasked(region, ignore):
    x, y, w, h = region
    return sum(
        not any(l <= i < l + width and t <= j < t + height for l, t, width, height in ignore)
        for j in range(y, y + h)
        for i in range(x, x + w)
    )


class Proofs:
    def _attach(self, proof):
        step = len(self.steps) - 1
        if self.sync and proof.get("audio"):
            raise ValueError(f"{self.name}: compare audio on a video-frame route without sync=True")
        if step < 0 or self.pending is not None or step in self.proofs:
            raise ValueError(f"{self.name}: attach one comparison immediately after an expectation")
        self.proofs[step] = proof
        return self

    def prove(self, without, *, field=None, region=None, minimum=1, audio=False):
        """Compare this step against a fresh play with just this step's chosen button removed."""
        if not isinstance(without, str) or without not in BUTTONS:
            raise ValueError("Choose one button to omit from this step")
        if type(audio) is not bool or (field is not None and not isinstance(field, str)):
            raise ValueError("Use audio=True or an expected field name")
        proof = dict(without=without)
        if field is not None:
            proof["field"] = field
        if region is not None:
            proof["region"] = box(region)
            proof["minimum"] = number(minimum, 1, region[2] * region[3], "minimum changed pixels")
        elif minimum != 1:
            raise ValueError("Choose a region for minimum changed pixels")
        if audio:
            proof["audio"] = True
        return self._attach(proof)

    def nonblank(self, region, *, minimum=1, changed_from=None):
        """Count pixels outside the region's most common color and optionally changes since an earlier step."""
        region = box(region)
        area = region[2] * region[3]
        if area < 2:
            raise ValueError("Choose a region of at least two pixels for nonblank")
        proof = dict(nonblank=True, region=region, minimum=number(minimum, 1, area - 1, "minimum nonblank pixels"))
        if changed_from is not None:
            proof["changedFrom"] = number(changed_from, 0, len(self.steps) - 2, "earlier step")
        return self._attach(proof)

    def reads(self, text, *, row=17, column=0):
        """Check literal text in the built-in fixed font at screen tile coordinates."""
        from ..interface.text import HUD, EXTRA

        number(row, 0, 17, "screen row")
        number(column, 0, 19, "screen column")
        if not isinstance(text, str) or not text.strip() or len(text) > 20 - column:
            raise ValueError(f"Use visible text from column {column}. Available cells: {20 - column}")
        glyphs = []
        for char in text:
            glyph = HUD.get(char, EXTRA.get(char))
            if glyph is None:
                raise ValueError(f"Built-in font lacks {char!r}. Use nonblank for custom lettering.")
            glyphs.append([f"0{bits:05b}00" for bits in glyph] + ["00000000"] * (8 - len(glyph)))
        mask = ["".join(line) for line in zip(*glyphs, strict=True)]
        return self._attach(dict(nonblank=True, region=[column * 8, row * 8, len(text) * 8, 8], mask=mask))

    def same_as(self, step=0, *, region=SCREEN, ignore=(), tolerance=0, fields=True):
        """Reassert the earlier fields and match its displayed pixels, excluding optional decoration."""
        source = number(step, 0, len(self.steps) - 2, "earlier step")
        if type(fields) is not bool:
            raise ValueError("Use fields=False to compare pixels while asserting different values")
        region = box(region)
        if not isinstance(ignore, (list, tuple)) or len(ignore) > 8:
            raise ValueError("Mask up to eight screen regions")
        masks = [box(rect) for rect in ignore]
        visible = unmasked(region, masks)
        if not visible:
            raise ValueError("The comparison must include unmasked pixels")
        number(tolerance, 0, visible - 1, "allowed pixel differences")
        proof = dict(sameAs=source, region=region, ignore=masks, tolerance=tolerance)
        if not fields:
            proof["pixelsOnly"] = True
        return self._attach(proof)

    def apply_proofs(self, steps):
        for index, proof in self.proofs.items():
            item = steps[index]
            if "without" in proof:
                key = proof["without"]
                if not any(key in token.partition(":")[0].split("+") for token in item["inputs"].split()):
                    raise ValueError(f"{self.name}: step {index} does not press {key}")
                if "field" in proof and proof["field"] not in item["expect"]:
                    available = ", ".join(item["expect"])
                    raise ValueError(f"{self.name}: compare a field asserted in step {index}. Choose from {available}")
            elif "sameAs" in proof and not proof.get("pixelsOnly"):
                previous = steps[proof["sameAs"]]["expect"]
                for name, value in previous.items():
                    if item["expect"].setdefault(name, value) != value:
                        raise ValueError(f"{self.name}: {name} differs from the earlier expectation")
                if len(item["expect"]) > MAX_STEP_FIELDS:
                    raise ValueError(f"{self.name}: compare up to {MAX_STEP_FIELDS} fields including the earlier ones")
            item["proof"] = proof
