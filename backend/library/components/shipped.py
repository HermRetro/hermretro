"""Compact agent-facing hints and search terms for the packaged helpers."""

from dataclasses import dataclass


@dataclass(frozen=True)
class Component:
    description: str
    use: str
    cost: str
    dependencies: tuple[str, ...] = ()
    keywords: str = ""
    topics: str = ""


SHIPPED = {
    "pixel_art": Component(
        "Python pixel grids, 2bpp tiles, sprite packing, PNG and C export",
        "In project_script: from art.gbart import grid, blank, blit, line; from art.gbtiles import tiles, tilemap, palette; from art.gbexport import png, c_array. See references/pixel-art.md",
        "Offline generation only. No ROM overhead beyond your exported data",
        keywords="drawing graphics images sprites sheets metasprites palettes preview assets encoding",
    ),
    "kit:lettering": Component(
        "Custom bitmap fonts and multiline text",
        "art.gbfont: text(glyphs(),'GO!') uses 5×7 HUD. Custom glyphs({'A':[2,5,7,5,5]},width=3)",
        "Offline indexed grids",
        ("pixel_art",),
        keywords="glyphs letters typography title labels",
    ),
    "kit:illustration": Component(
        "Draw shapes, layer backgrounds and pack palettes",
        "art.gbpaint: rect, disc, compose(w,h,layers), background(pixels,palettes,slots). See references/pixel-art.md",
        "Offline, one bank per export",
        ("pixel_art",),
        "canvas drawing layers title screen circles rectangles",
    ),
    "kit:sprite_sheet": Component(
        "Sprite poses with shared tiles and offsets",
        "art.gbsheet.animation(poses,tall=True) returns tile bytes and lists of (x,y,tile)",
        "Offline, one bank per export",
        ("pixel_art",),
        "metasprites frames oam",
    ),
    "kit:search_batches": Component(
        "Resumable Python searches",
        "art.gbbatch_search.batch('scratch/state.json','v1',initial,step), step(state) returns (state,done). Run again until done.",
        "Offline JSON checkpoints",
        keywords="solver puzzle resumable timeout generation",
    ),
    "input": Component(
        "Button edges and held controls",
        "input_update() after vsync(), read input_pressed/input_held. Optional input_buffer(1) catches short taps",
        "7 bytes, buffered mode uses one VBlank handler",
        keywords="joypad dpad press release controller",
    ),
    "loop": Component(
        "Title, play, pause and retry states",
        "Call game_loop() from main or edit loop.c",
        "Owns the frame loop",
        ("input",),
        keywords="main menu start reset",
    ),
    "body": Component(
        "Movement, physics and tile collision",
        "body_move(&body, solid)",
        "10 bytes/body, 1/16 px units, 8 px/frame max",
        keywords="walls solid platformer movement",
    ),
    "sprites": Component(
        "Draw, flip and clip metasprites",
        "sprites_begin(first), sprites_draw(...), sprites_end()",
        "40 objects total, 10 per scanline",
        keywords="oam render sprite",
    ),
    "hud": Component(
        "Window text, numbers and score",
        "hud_init(rows), hud_text(x,y,text)",
        "VRAM bank 1 tiles 0–42, BG palette 7",
        keywords="display digits status bar",
    ),
    "fade": Component(
        "Palette transitions",
        "fade_colors(...), fade_in(), fade_update() per frame. Queue changes with fade_palette(slot, colors)",
        "16 frames, owns palettes during fade",
        keywords="screen fade",
    ),
    "scroll": Component(
        "Tilemap camera scrolling",
        "scroll_map(...), scroll_to(x,y)",
        "Up to 255 × 255 tiles, map and attributes in one bank",
        keywords="map background",
    ),
    "levels": Component(
        "Banked sample level data", "level_tile(level,x,y)", "Auto-banked ROM", keywords="maps tiles stage"
    ),
    "far": Component(
        "Copy banked ROM data",
        "far_copy(dest,bank,src,length)",
        "Switches banks during copy",
        keywords="banking data transfer",
    ),
    "save": Component(
        "Battery save and load",
        "save_load(&data,sizeof data), save_store(&data,sizeof data)",
        "Needs saveKiB 8, 32 or 128",
        keywords="persistence persistent reboot sram high score",
    ),
    "sound": Component(
        "Music and audio effects",
        "sound_init(), sound_update() per frame",
        "4 sound channels",
        keywords="sfx audio playback",
    ),
    "tune": Component(
        "Example music and sound effects",
        "music_play(tune)",
        "Uses sound's channels",
        ("sound",),
        keywords="melody song sfx",
    ),
    "random": Component(
        "Seeded random numbers",
        "random_tick() until input, random_seed(), random_below(n)",
        "Uses GBDK random state",
        keywords="rng seed procedural",
    ),
    "motion": Component(
        "Steering, momentum, drag and gravity",
        "motion_steer(v,target,accel,drag), motion_gravity(v,pull,terminal)",
        "No stored state",
        keywords="acceleration deceleration braking velocity speed independent movement physics drift wind falling",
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
        keywords="sprite animation animate animated poses states timing looping one-shot",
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
        keywords="hp hurt damage depletion recovery immunity invincibility lives",
    ),
    "countdown": Component(
        "Timers and cooldowns",
        "countdown_tick(&left,reload) fires on expiry, 0 reload stops",
        "2 bytes/timer",
        keywords="delay period timer interval repeat",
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
        keywords="scroll scrolling follow boundaries clamp deadzone",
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
    "pool": Component(
        "Reusable object slots",
        "pool_init(&pool,links,n), pool_take, pool_release",
        "4 bytes + 1/slot, up to 255",
        keywords="entity pooling allocation free list recycle",
    ),
    "overlap": Component(
        "Hitbox and hurtbox intersections",
        "overlap_test(&a,&b)",
        "6 bytes/box",
        keywords="collision rectangle aabb contact",
    ),
    "projectile": Component(
        "Shot movement and lifetime",
        "projectile_step(&shot) moves on 1",
        "7 bytes/shot",
        keywords="bullet shooting firing missile velocity travel expiry",
    ),
    "patrol": Component(
        "Patrol between two bounds",
        "patrol_step(&path,low,high,speed) reports turns",
        "3 bytes/path",
        keywords="enemy platform ping pong endpoint reverse",
    ),
    "pursuit": Component(
        "Chase or flee a target",
        "pursuit_axis(pos,target,speed,gap) returns velocity",
        "No stored state",
        keywords="enemy homing tracking follow evade seek steering",
    ),
    "spawn": Component(
        "Spawn delay and availability",
        "spawn_tick(&wait,interval,available) fires when due",
        "2 bytes/source",
        keywords="spawner enemy hazards rate wave interval capacity",
    ),
    "pickup": Component(
        "Collectibles and respawn",
        "pickup_tick(&hidden,touching,delay) returns 1 to award",
        "2 bytes/item",
        keywords="pickup collect loot coins items cooldown",
    ),
    "particles": Component(
        "Particle motion and lifetime",
        "particle_step(&p,gravity) returns 1 to draw",
        "7 bytes/particle",
        keywords="debris sparks dust effect burst",
    ),
    "shake": Component(
        "Camera shake offsets",
        "shake_offset(&axis,strength) each frame",
        "2 bytes/axis",
        keywords="screen vibration rumble impact",
    ),
    "flash": Component(
        "Sprite or palette flashes",
        "flash_start(&f,ticks,period), flash_tick(&f)",
        "4 bytes/flash",
        keywords="hit blink pulse flicker damage",
    ),
    "hitstop": Component(
        "Brief impact freezes",
        "hitstop_request(&left,ticks), hitstop_tick(&left)",
        "1 byte/group",
        keywords="hit stop hit-stop pause freeze frames",
    ),
    "palette_cycle": Component(
        "Rotate selected colors",
        "palette_cycle(colors,count,reverse) then upload",
        "In place, 2 bytes/color",
        keywords="palette cycling colours water lava",
    ),
    "transition": Component(
        "Timed screen changes",
        "transition_begin(&t,out,hold,in), transition_tick(&t)",
        "4 bytes/transition",
        keywords="scene wipe cut fade change",
    ),
    "tween": Component(
        "Linear and eased interpolation",
        "tween_progress(t,duration,curve), tween_value(a,b,progress)",
        "No stored state",
        keywords="easing interpolation in out lerp",
    ),
    "typewriter": Component(
        "Progressive dialogue text",
        "typewriter_begin(&w,text), typewriter_tick(&w,gap)",
        "3 bytes/writer + text",
        keywords="text reveal typing letters glyphs dialog",
    ),
    "menu": Component(
        "Selection and held navigation",
        "menu_tick(&m,count,dir,wrap,delay,repeat)",
        "3 bytes/cursor",
        keywords="menu cursor navigation selection choice input repeat wrap",
    ),
    "kit:tilemaps": Component(
        "Named tiles, stamps and solid cells",
        "art.gbmap.Room(w,h,atlas,base).apply(ops,dry_run=True). See references/pixel-art.md",
        "Offline. Export only needed layers",
        ("pixel_art",),
        keywords="tileset atlas layer room motif terrain decoration paint walls level layout map tilemap",
    ),
    "kit:art_preview": Component(
        "Animation, scene and HUD previews",
        "art.gbpreview: sheet, scene, budget. See references/pixel-art.md",
        "Offline. Verify motion in the ROM",
        ("pixel_art",),
        keywords="dialogue font width contact sheet scanline layout preview readability overflow glitch flicker",
    ),
    "kit:world": Component(
        "Check doors and route reachability",
        "art.gbworld.check(rooms,links,start). See references/components.md",
        "Offline. Uses tile coordinates",
        keywords="doors navigation transitions reachability connections landing exits rooms gates paths backtracking dungeon",
    ),
    "kit:composer": Component(
        "Notes and effects to editable C",
        "art.gbmusic: song, effect. See references/sound.md",
        "Offline. Uses sound channels",
        ("sound",),
        keywords="soundtrack pitch melody notes compose drums sequence sfx music",
    ),
    "kit:asset_batch": Component(
        "Preview or write generated outputs",
        "art.gbbatch.publish(outputs,dry_run=True). See references/components.md",
        "Offline. Checks for hand edits",
        keywords="batch assets export regenerate files headers",
    ),
}
