"""Compact agent-facing hints and search terms for the packaged C source pairs."""

from dataclasses import dataclass


@dataclass(frozen=True)
class Component:
    description: str
    use: str
    cost: str
    dependencies: tuple[str, ...] = ()
    keywords: str = ""


SHIPPED = {
    "input": Component(
        "Button edges and held controls",
        "input_update() after vsync(), then input_pressed or input_held",
        "3 button bytes",
    ),
    "loop": Component(
        "Title, play, pause and retry states",
        "Call game_loop() from main or edit loop.c",
        "Owns the frame loop",
        ("input",),
    ),
    "body": Component(
        "Movement, physics and tile collision",
        "body_move(&body, solid)",
        "10 bytes/body, 1/16 px units, 8 px/frame max",
    ),
    "sprites": Component(
        "Draw, flip and clip metasprites",
        "sprites_begin(first), sprites_draw(...), sprites_end()",
        "40 objects total, 10 per scanline",
    ),
    "hud": Component(
        "Window text, numbers and score", "hud_init(rows), hud_text(x,y,text)", "VRAM bank 1 tiles 0–42, BG palette 7"
    ),
    "fade": Component(
        "Palette transitions",
        "fade_colors(...), fade_in(), fade_update() per frame",
        "16 frames, owns palettes during fade",
    ),
    "scroll": Component(
        "Tilemap camera scrolling",
        "scroll_map(...), scroll_to(x,y)",
        "Up to 255 × 255 tiles, map and attributes in one bank",
    ),
    "levels": Component("Banked sample level data", "level_tile(level,x,y)", "Auto-banked ROM"),
    "far": Component("Copy banked ROM data", "far_copy(dest,bank,src,length)", "Switches banks during copy"),
    "save": Component(
        "Battery save and load",
        "save_load(&data,sizeof data), save_store(&data,sizeof data)",
        "Needs saveKiB 8, 32 or 128",
    ),
    "sound": Component("Music and audio effects", "sound_init(), sound_update() per frame", "4 sound channels"),
    "tune": Component("Example music and sound effects", "music_play(tune)", "Uses sound's channels", ("sound",)),
    "random": Component(
        "Seeded random numbers", "random_tick() until input, random_seed(), random_below(n)", "Uses GBDK random state"
    ),
    "motion": Component(
        "Steering, momentum, drag and gravity",
        "motion_steer(v,target,accel,drag), motion_gravity(v,pull,terminal)",
        "No stored state",
        keywords="acceleration deceleration braking velocity speed independent movement physics",
    ),
    "jump_window": Component(
        "Jump buffering and coyote time",
        "jump_take(&jump,pressed,grounded,buffer,coyote) fires once",
        "2 bytes/actor",
        keywords="ledge grace input platform jump buffer",
    ),
    "animation": Component(
        "Timed frame sequences and clip transitions",
        "animation_tick(&anim,clip) returns image index",
        "5 bytes/actor, 2 bytes/frame + 4/clip",
        keywords="sprite animation states timing looping one-shot",
    ),
    "facing": Component(
        "Directional sprites and mirroring",
        "facing_turn(dir,x,y) or facing_flip(flip,x)",
        "1 byte/actor",
        keywords="flip orientation turn direction",
    ),
    "impact": Component(
        "Collision bounce and knockback",
        "impact_bounce(incoming,loss), impact_push(v,impulse,limit)",
        "No stored state",
        keywords="recoil rebound response reflect",
    ),
    "health": Component(
        "Damage, healing and invulnerability",
        "health_tick(&life) before health_hit(&life,damage,protection)",
        "2 bytes/actor",
        keywords="hp hurt immunity invincibility lives",
    ),
    "countdown": Component(
        "Timers and cooldowns",
        "countdown_tick(&left,reload) fires on expiry, 0 reload stops",
        "2 bytes/timer",
        keywords="delay period interval repeat",
    ),
    "score": Component(
        "Scoring with multipliers",
        "total = score_add(total,points,multiplier)",
        "2 bytes/total, caps at 65535",
        keywords="points award",
    ),
    "combo": Component(
        "Timed streak multiplier",
        "combo_tick(&chain) before combo_hit(&chain,window,max)",
        "2 bytes/streak",
        keywords="scoring bonus chain consecutive",
    ),
    "hud_value": Component(
        "Skip unchanged HUD numbers",
        "hud_value_draw(&field,x,y,value,digits) after hud_init",
        "3 bytes/field plus hud",
        ("hud",),
        keywords="score update counter redraw dirty",
    ),
    "camera": Component(
        "Bounded camera tracking with dead zone",
        "camera_follow(origin,target,near,far,limit,step) per axis",
        "2 bytes/axis",
        keywords="scroll follow boundaries clamp deadzone",
    ),
    "states": Component(
        "Gameplay transitions, pause and restart",
        "states_enter(&s,id), states_toggle_pause(&s), states_restart(&s,first)",
        "3 bytes/machine",
        keywords="fsm resume retry reset state",
    ),
    "checkpoint": Component(
        "Restore a snapshot in RAM",
        "checkpoint_store(&point,&data,sizeof data), checkpoint_restore likewise",
        "6 bytes/slot plus your buffer",
        keywords="respawn retry progress restore checkpoint restart",
    ),
}
