import test from "node:test";
import { compose, skip } from "./fixture.mjs";
import { archive, compareInputs, controller, samplePosition } from "./native-project.mjs";

test("the platform jump arc agrees through a held jump, a tap and landing", { skip }, async (t) => {
  const project = await controller(t, "PLATFORM", {});
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
${samplePosition}
g.test("land","-:20 a:12 -:39",sync=True).expect(grounded=1,hero={"y":64})
g.build()`,
    await archive(project),
  );
  await compareInputs(project, build, "platform-jump");
});

for (const [obstacle, action] of [
  ["wall", "kicking off a wall"],
  ["edge", "falling without an extra jump"],
  ["grace", "jumping just after leaving a ledge"],
  ["extra", "using an extra jump while falling"],
  ["rising", "using an extra jump during ascent"],
  ["buffer", "pressing jump just before landing"],
  ["disabled", "disabling the jump buffer"],
]) {
  test(`platform position and velocity when ${action}`, { skip, timeout: 120000 }, async (t) => {
    const wall = obstacle === "wall";
    const project = await controller(t, "PLATFORM", {
      FEAT_PLATFORM_WALL_JUMP: Number(wall),
      FEAT_PLATFORM_COYOTE_TIME: Number(obstacle !== "disabled"),
      FEAT_PLATFORM_DOUBLE_JUMP: 1,
      plat_extra_jumps: Number(["extra", "rising"].includes(obstacle)),
      plat_jump_buffer_frames: ["buffer", "disabled"].includes(obstacle) ? 5 : 1,
      plat_walk_vel: 6144,
      plat_walk_acc: 0,
      plat_min_vel: 6144,
      plat_grav: 2048,
      plat_hold_grav: 1024,
      plat_jump_vel: 16384,
      plat_jump_hold_vel: 0,
      plat_wall_kick: 819,
      plat_wall_jump_max: 1,
      plat_coyote_frames: obstacle === "grace" ? 6 : 0,
    }, (scene) => {
      scene.collisions = Array.from({ length: 360 }, (_, i) => {
        const row = Math.floor(i / 20), column = i % 20;
        const blocked = wall ? column === 11 || row >= 10 : row >= 12 || (row === 10 && column < 11);
        return blocked ? "0f!" : "00!";
      }).join("");
    });
    const { build } = await compose(t, `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
${samplePosition}
g.test("land","-:24",sync=True).expect(grounded=1,hero={"x":72,"y":64})
g.build()`, await archive(project));
    await compareInputs(project, build, "air-" + obstacle);
  });
}

test("a running jump integrates partial gravity and holds the launch boost", { skip }, async (t) => {
  const project = await controller(t, "PLATFORM", {
    plat_run_boost: 2048,
    plat_jump_vel: 9811,
    plat_jump_hold_vel: 631,
    plat_jump_hold_frames: 3,
    plat_hold_grav: 612,
    plat_grav: 1273,
    plat_max_fall_vel: 7830,
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
${samplePosition}
g.test("boost","-:20 right:9 right+a:6",sync=True).expect(grounded=0).then("-:44",grounded=1)
g.build()`,
    await archive(project),
  );
  await compareInputs(project, build, "boost-jump");
});
