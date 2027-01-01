"""Pocket Circuit. Hold A to race. Steer with left/right and brake with B."""

from hermretro import Game

g = Game("Pocket Circuit")

# Water, striped barriers and island greens use separate palettes.
road = "2b3351 3c4662 97d2db fdf3b9"
kerb = "1a2a44 913654 ef6053 fff2cb"
coast = "14748e 20a1ae 4fd7bc c6f4c8"
pines = "173851 165763 1a9988 afdf79"

g.terrain(":", "00000000 01000000 00000000 00000100 00000000 00000000 00010000 00000000", "", road)
g.terrain("-", "........ ........ ........ .......1 13333331 ........ ........ ........", "", road)
g.terrain("!", "....3... ....3... ....3... ....3... ....3... ....3... ....3... ....1...", "", road)
g.terrain("|", "33003300 33003300 00330033 00330033 33003300 33003300 00330033 00330033", "trigger", road)
g.terrain("#", "11111111 22223333 22223333 22223333 22223333 22223333 11111111 00000000", "solid", kerb)
g.terrain("I", "01222210 01222210 01222210 01222210 01333310 01333310 01333310 01333310", "solid", kerb)
g.terrain("~", "01111110 11111111 11111111 11222111 11111111 11111111 11111111 11111111", "solid", coast)
g.terrain("w", "11111111 11111111 11211113 23332122 11111111 11111111 11111111 11111111", "solid", coast)
g.terrain("T", "11133111 11332211 13222221 11222211 13222221 12222221 10011001 00000000", "solid", pines)
g.terrain("G", "11111111 11131111 11211111 11111111 11111111 11112111 11111111 11111111", "solid", pines)
g.terrain(">", "00100000 00220000 00022000 00002200 00002200 00022000 00220000 00100000", "", road)


# The same eight gates drive the start grid, the rival lanes and lap timing.
points = [(10, 6), (36, 6), (42, 12), (42, 22), (36, 28), (10, 28), (4, 22), (4, 12)]
course = g.race.track("isles", width=48, height=34, points=points, laps=2, clock="frames")


def scenery(x, y):
    mark = course.rows[y][x]
    if mark == ":":
        if y == 6 and x in (14, 15, 16):
            return ">"
        if y in (6, 28) and 10 < x < 36 and x % 2 == 1:
            return "-"
        if x in (4, 42) and 12 < y < 22 and y % 2 == 1:
            return "!"
    if mark != "#":
        return mark
    if x > 0 and x < 47 and (course.rows[y][x - 1] != "#" or course.rows[y][x + 1] != "#"):
        return "I"
    if y > 0 and y < 33 and (course.rows[y - 1][x] != "#" or course.rows[y + 1][x] != "#"):
        return "#"
    if (x - 23) ** 2 + 3 * (y - 17) ** 2 < 126:
        return "T" if (x + y) % 3 else "G"
    return "w" if (x * 19 + y * 7) % 9 == 0 else "~"


course.rows = ["".join(scenery(x, y) for x in range(48)) for y in range(34)]
g.transition(fade=3, hold=1, reveal=3, retries=True)
g.race.driver(speed=3, acceleration_frames=3, steering=3, grip=24)
g.race.rival("blue", speed=2.35, lane=1)
g.race.rival("cyan", speed=2.7, lane=-1)
g.on("race_done && race_place==1", "won=1")
g.on("race_done && race_place>1", "lost=1")
g.on("race_lap", g.sfx("lap", "A5>C6 6 v9-1"), edge="rise")
g.hud("A RACE    B BRAKE", when="!race_started", align="center")
g.hud("P{race_place} LAP {race_current}/2 {race_time:clock}", when="race_started && !race_done", align="center")
g.hud("GOLD L{race_best_lap} {race_best:clock}", when="won", align="center")
g.hud("PLACE {race_place}   A RETRY", when="lost", align="center")

turn = "a+right:6"
half = f"a:65 {turn} a:18 {turn} a:21 {turn} a:18 {turn}"
lap = f"{half} {half}"
g.check("grid", "-:180", screen=True, race_started=0, race_time=0, race_finishers=0)
g.check("bay", "a:80", screen=True, race_started=1)
g.check("circuit", lap, screen=True, race_lap=1, race_best=286, overflow=0)
race = f"{lap} {lap} -:40"
g.measure("pace", race, observe={"event": "race_lap"}, max_late=0, expect={"race_place": 1, "overflow": 0})
g.check(
    "podium",
    race,
    screen=True,
    race_done=1,
    won=1,
    race_time=580,
    race_last=294,
    race_best=286,
    race_best_lap=1,
    dropped=0,
)
g.check("reverse", "down:75 -:30", race_lap=0, race_next=1, race_started=1)
g.test("delayed", f"a:2 -:150 {race}").expect(
    lost=1, race_place=3, race_finishers=2, race_lap=2, race_time=726, race_best=292, race_best_lap=2
).then(
    "a:6 -:30",
    race_started=0,
    race_done=0,
    race_time=0,
    race_best=0,
    race_place=1,
    race_current=1,
    race_best_lap=0,
    lost=0,
)
# A retry just past the first camera tile should reuse the road for the next crossing.
g.measure(
    "reenter",
    "right+start:6 down+right+start:21 start:2 right:10",
    setup="a+right:10",
    max_late=0,
    expect={"race_started": 1, "overflow": 0},
)
g.build()
