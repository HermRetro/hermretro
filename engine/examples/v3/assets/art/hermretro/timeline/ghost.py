"""Record positions in world pixels. A ghost never owns an actor slot."""

from ..compiler.contract import ident


class Ghost:
    def __init__(self, game):
        self.game = game
        self.configured = False
        self.sprite = self.at = self.flip = None
        self.record = "pressed & J_A"
        self.play = "pressed & J_B"
        self.stop = "0"

    def enable(
        self,
        sprite=None,
        *,
        at=None,
        flip=None,
        samples=120,
        every=2,
        loop=False,
        record="pressed & J_A",
        play="pressed & J_B",
        stop="0",
    ):
        if self.configured:
            raise ValueError("Use one ghost recording at a time")
        if at is not None and (not isinstance(at, (list, tuple)) or len(at) != 2):
            raise ValueError("Track a pair of world expressions such as ('hero.x','hero.y')")
        self.game.use("ghost", samples=samples, every=every, loop=loop)
        self.configured = True
        self.sprite = ident(sprite) if sprite else None
        self.at, self.flip = at, flip
        self.record, self.play, self.stop = record, play, stop
        return self

    def compile(self, out, plan):
        if "ghost" not in plan.packages:
            return
        hero = self.game.actors.player
        if not hero and (self.at is None or self.sprite is None):
            raise ValueError("Add a player to record or pass g.ghost a sprite name and at=(x,y)")
        if self.sprite and self.sprite not in self.game.art.poses:
            raise ValueError(f"Define the ghost sprite {self.sprite} with g.sprite")
        x, y = self.at or ("hero.x", "hero.y")
        flip = self.flip if self.flip is not None else ("hero.flip" if hero else 0)
        pose = "POSE_" + self.sprite if self.sprite else "hero.pose"
        poses = self.game.art.poses
        pieces = len(poses[self.sprite]) if self.sprite else max(map(len, poses.values()))
        plan.charge("ghost", "sprites", pieces)
        plan.charge("ghost", "wram", 6 * plan.packages["ghost"].values["samples"])
        out.header += """
extern int16_t ghost_x, ghost_y;
extern uint16_t ghost_count, ghost_index;
extern uint8_t ghost_playing, ghost_recording, ghost_done;
void hr_record(void) BANKED;
void hr_replay(void) BANKED;
void hr_stop_ghost(void) BANKED;
"""
        out.files["game_ghost.h"] = f"""#include "game_fields.h"
#define HR_GHOST_X ({x})
#define HR_GHOST_Y ({y})
#define HR_GHOST_POSE ({pose})
#define HR_GHOST_FLIP ({flip})
#define HR_GHOST_RECORD ({self.record})
#define HR_GHOST_PLAY ({self.play})
#define HR_GHOST_STOP ({self.stop})
"""
