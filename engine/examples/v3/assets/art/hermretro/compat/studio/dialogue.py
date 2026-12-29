"""Translate text, portraits, cursor movement and result values to the hardware window."""

from math import ceil

from ...compiler.contract import number
from . import fonts
from .catalog import items, symbol
from .maps import colors, image, indices
from .values import literal

COMMANDS = {
    "EVENT_TEXT",
    "EVENT_TEXT_DRAW",
    "EVENT_TEXT_SET_ANIMATION_SPEED",
    "EVENT_SET_FONT",
    "EVENT_MENU",
    "EVENT_CHOICE",
    "EVENT_SET_DIALOGUE_FRAME",
    "EVENT_DIALOGUE_CLOSE_NONMODAL",
}


def bitmap(catalog, kind, uid, size, source=None):
    picture = image(catalog, kind, uid, source=source)
    if picture.size != (size, size):
        raise ValueError(f"Use a {size} by {size} {kind} image")
    data = indices(picture).tobytes()
    return [data[i : i + size] for i in range(0, len(data), size)]


def delay(args):
    if args.get("closeDelayUnits") == "frames":
        return literal(args.get("closeDelayFrames", 30))
    return ceil(60 * literal(args.get("closeDelayTime", 0.5), fraction=True))


def pacing(ui, args):
    speed = number(literal(args.get("speed", 1)), 0, 7, "text speed")
    ticks = 1 << (speed - 1) if speed else 0
    return ui.pacing(
        ticks,
        enter=literal(args.get("speedIn", 0)),
        exit=literal(args.get("speedOut", 0)),
        fast=args.get("allowFastForward", True),
    )


class Dialogue:
    def __init__(self, catalog, game, values):
        self.catalog = catalog
        self.game = game
        self.ui = game.ui
        self.values = values
        self.initialized = False

    def setup(self):
        if self.initialized:
            return
        self.ui.style(palette=colors(self.catalog, self.catalog.scenes()[0], 7))
        fonts.initialize(self.catalog, self.ui)
        source = self.catalog.files.get("assets/ui/frame.png")
        border = bitmap(self.catalog, "ui", "frame", 24, source) if source is not None else None
        self.ui.frame("gs_default", border)
        self.ui.replace_notices = True
        self.catalog.diag.note(
            "Dialogue uses the first scene's UI palette and V3 text metrics. Check line breaks, paging and window timing."
        )
        self.initialized = True

    def frame(self, uid):
        if not uid:
            return "hr_set_frame(0)"
        name = self.catalog.name("tileset", uid)
        if name not in self.ui.frames:
            self.ui.frame(name, bitmap(self.catalog, "tileset", uid, 24))
        return f"hr_set_frame(FRAME_{name})"

    def avatar(self, uid):
        if not uid:
            return None
        name = self.catalog.name("avatar", uid)
        if name not in self.ui.portraits:
            self.ui.portrait(name, bitmap(self.catalog, "avatar", uid, 16))
        return name

    def text(self, site, args):
        raw = args.get("text", " ")
        pages = raw if isinstance(raw, list) else [raw]
        if not 1 <= len(pages) <= 64:
            raise ValueError("Use 1 to 64 text pages")
        for item in items(args.get("references", []), "text references"):
            if item.get("type") == "font":
                fonts.register(self.catalog, self.ui, item.get("id"))
        pages = [self.values.text(page, site, dialogue=True) for page in pages]
        close = args.get("closeWhen", "key")
        if close not in ("key", "text", "notModal"):
            raise ValueError("Choose key, text or notModal for closeWhen")
        modal = close != "notModal"
        if not modal and len(pages) != 1:
            raise ValueError("Use one page per nonmodal text event")
        clear = args.get("clearPrevious", True)
        if type(clear) is not bool:
            raise ValueError("Use a boolean for clearPrevious")
        frame = args.get("showFrame", True)
        edge = int(bool(frame))
        x = number(args.get("textX", 1), edge, 19 - edge, "text X")
        y = number(args.get("textY", 1), edge, 17 - edge, "text Y")
        low = number(args.get("minHeight", 4), 1, 18, "minimum height")
        high = number(args.get("maxHeight", 7), max(low, y + edge + 1), 18, "maximum height")
        lines = min(high - y - edge, number(args.get("textHeight", 5), 1, 18, "text height"))
        tallest = max(1 + page.count("\n") for page in pages)
        height = max(low, min(lines, tallest) + y + edge)
        slide = tuple(literal(args.get(key, -1)) for key in ("speedIn", "speedOut"))
        box = self.ui.box(
            position=args.get("position", args.get("textPosition", "bottom")),
            rows=height,
            lines=lines,
            inset=(x, y),
            retain=not clear,
            close=args.get("closeButton", "a") if close == "key" else "a",
            delay=delay(args) if close == "text" else None,
            slide=slide,
            studio_timing=True,
        )
        portrait = self.avatar(args.get("avatarId"))
        # Studio opens once for the event. Confirmation replaces the text
        # in the existing window, without unlocking input between pages.
        message = symbol("text", f"{site.path}/0", "page")
        show = self.ui.dialogue(
            message,
            pages[0] if len(pages) == 1 else pages,
            box=box,
            portrait=portrait,
            frame=None if frame and clear else False,
            modal=modal,
        )
        return [("say", message) if modal else ("do", show)]

    def menu(self, site, args, choice):
        field = self.values.field(args.get("variable"), site)
        if choice:
            options = [args.get("trueText") or "Choice A", args.get("falseText") or "Choice B"]
            layout = "choice"
        else:
            count = number(literal(args.get("items", 2)), 1, 8, "menu items")
            options = [args.get(f"option{i}") or f"Item {i}" for i in range(1, count + 1)]
            layout = args.get("layout", "menu")
            if layout not in ("menu", "dialogue"):
                raise ValueError("Use menu or dialogue layout")
            layout = "list" if layout == "menu" else "columns"
        cancel_last = choice or args.get("cancelOnLastOption", False)
        cancel = choice or args.get("cancelOnB", False)
        if type(cancel_last) is not bool or type(cancel) is not bool:
            raise ValueError("Use booleans for menu cancellation")
        actions = {}
        for i, label in enumerate(options, 1):
            text = self.values.text(label, site)
            if text in actions or not text.strip() or "\n" in text:
                raise ValueError("Use distinct, single-line menu labels")
            value = 0 if cancel_last and i == len(options) else i
            actions[text] = f"{field}={value}"
        box = self.ui.box(width=10 if layout == "list" else 20, layout=layout, initial=field)
        name = symbol("menu", site.path, "menu")
        self.ui.menu(name, actions, box=box, cancel=cancel, on_close=f"if(selection==255) {field}=0")
        return [("say", name)]

    def action(self, site, cmd, args):
        if cmd == "EVENT_TEXT_SET_ANIMATION_SPEED":
            return [("do", pacing(self.ui, args))]
        if cmd == "EVENT_DIALOGUE_CLOSE_NONMODAL":
            self.game.use("interface")
            self.ui.can_dismiss = True
            return [("do", "hr_close_dialogue()")]
        self.setup()
        if cmd == "EVENT_TEXT_DRAW":
            text = self.values.text(args.get("text", " "), site)
            x, y = (literal(args.get(key, 0)) for key in ("x", "y"))
            return [("do", self.ui.draw(text, x, y, layer=args.get("location", "background")))]
        if cmd == "EVENT_SET_FONT":
            return [("do", fonts.register(self.catalog, self.ui, args.get("fontId")))]
        if cmd == "EVENT_SET_DIALOGUE_FRAME":
            return [("do", self.frame(args.get("tilesetId")))]
        if cmd == "EVENT_TEXT":
            return self.text(site, args)
        return self.menu(site, args, cmd == "EVENT_CHOICE")
