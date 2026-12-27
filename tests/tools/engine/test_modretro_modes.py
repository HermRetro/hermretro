"""A parity match must still fail when both servers would miss the same gameplay requirement."""

import runpy
import unittest
from pathlib import Path
from unittest import mock

from tests.support import isolated_home


class ModRetroModes(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.modes = runpy.run_path(str(Path(__file__).resolve().parents[3] / "tools/engine/modretro_modes.py"))

    def test_controls_need_a_grid_step_jump_diagonal_and_locked_axis(self):
        for kind, positions in (
            ("TOPDOWN", [(72, 64), (74, 64), (80, 64)]),
            ("PLATFORM", [(72, 104), (72, 66), (72, 104)]),
            ("ADVENTURE", [(72, 64), (82, 53)]),
            ("POINTNCLICK", [(72, 64), (82, 53)]),
            ("SHMUP", [(72, 65), (72, 65), (72, 65)]),
        ):
            with self.subTest(kind=kind):
                self.modes["controls"](kind, mock.Mock(side_effect=positions))
                wrong = [*positions]
                wrong[1] = (72, 49) if kind == "SHMUP" else positions[0]
                with self.assertRaisesRegex(ValueError, kind):
                    self.modes["controls"](kind, mock.Mock(side_effect=wrong))

    def test_cursor_crosses_the_wall_and_needs_a_click_while_the_ship_scrolls_on_its_own(self):
        route = self.modes["route"]
        cursor = mock.Mock(side_effect=[(72, 64), (82, 53), (144, 53), (144, 53), (127, 53), (14, 53), (48, 40)])
        route("POINTNCLICK", cursor, mock.Mock(), "exit", "exit")
        self.assertEqual(
            cursor.call_args_list[-2:], [mock.call("hover", 124), mock.call("click", 90, "a", scene="exit")]
        )
        ship = mock.Mock(side_effect=[(72, 65)] * 3 + [(104, 65), (104, 65), (87, 65), (48, 8), (48, 40)])
        route("SHMUP", ship, mock.Mock(), "flight", "exit")
        self.assertEqual(
            ship.call_args_list[-2:],
            [mock.call("door", 124, scene="flight"), mock.call("auto-scroll", 280, scene="exit")],
        )

    def test_screen_boundary_wall_penetration_and_a_failed_turn_are_not_success(self):
        for positions in (
            [(144, 52), (144, 52), (124, 52)],
            [(104, 52), (105, 52), (88, 52)],
            [(104, 52), (104, 52), (104, 52)],
        ):
            with self.subTest(positions=positions), self.assertRaisesRegex(ValueError, "stop at x=104"):
                observe = mock.Mock(side_effect=[(72, 64), (82, 53), *positions])
                self.modes["route"]("ADVENTURE", observe, mock.Mock(), "exit", "exit")

    def test_transition_needs_the_authored_scene_id_even_if_names_and_sprite_coordinates_match(self):
        gameplay = self.modes["gameplay"]
        start = {"name": "Start", "id": "start"}
        finish = {"name": "Exit", "id": "finish"}
        course = mock.Mock(return_value=(start, finish, finish))
        scenes = iter([start] * 5 + [{**finish, "id": "another-room"}])
        positions = iter([(72, 64), (82, 53), (104, 53), (104, 53), (88, 53), (48, 40)])

        def respond(tool, **kwargs):
            if tool == "rom_build":
                return {"rom": {"sha256": "build"}, "outputPath": "output.gbc"}
            if tool == "emulator_step":
                return {"romSha256": "build", "frame": 120, "sampledButtons": kwargs["buttons"]}
            if tool == "emulator_debug":
                return {"scene": {"sceneId": next(scenes)["id"], "name": "Exit"}}
            if tool == "emulator_inspect":
                x, y = next(positions)
                return {"objects": [{"x": x + 8, "y": y}, {"x": x, "y": y}]}
            return {}

        call = mock.Mock(side_effect=respond)
        with (
            mock.patch.dict(gameplay.__globals__, course=course),
            self.assertRaisesRegex(ValueError, "Exit after door"),
        ):
            gameplay(call, self.home.base, "ADVENTURE")
        call.assert_called_with("emulator_close")
