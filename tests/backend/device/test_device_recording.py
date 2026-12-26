import base64
import unittest
from pathlib import Path
from unittest import mock

from backend.device.gateway import recording_rpcs
from backend.game import layout
from backend.player import captures, clips, rpcs as player_rpcs
from tests.backend.player.mp4_files import read, recording
from tests.support import isolated_home, make_installed_game


class DeviceRecording(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.hardware = True
        self.ctx = mock.Mock(profile_name="hermretro")
        self.ctx.get_config = lambda key, default=None: self.hardware if key == "hardware_enabled" else default
        self.game, self.root = make_installed_game(self.home)
        self.instance = self.call("prepare").get("instance")

    def call(self, action, ctx=None, **params):
        if action in ("begin", "append"):
            params.setdefault("instance", self.instance)
        return recording_rpcs.rpc_device_recording(ctx or self.ctx)({"action": action, "id": self.game, **params})

    def test_replacing_the_game_at_the_same_path_invalidates_the_connection(self):
        self.assertTrue(self.instance)
        clip = self.call("begin")["clip"]
        self.assertEqual(self.call("prepare")["instance"], self.instance)
        old = self.root.with_name("previous")
        self.root.rename(old)
        self.root.mkdir()
        (old / "captures").rename(self.root / "captures")
        self.assertNotEqual(self.call("prepare")["instance"], self.instance)
        for recent in (True, False):
            self.assertEqual(self.call("begin", last30=recent)["code"], "GAME_CHANGED")
        self.assertEqual(self.send(clip)["code"], "GAME_CHANGED")
        self.assertEqual(self.call("begin", instance=None)["code"], "GAME_CHANGED")
        screenshot = {"id": self.game, "kind": "screenshot", "png": base64.b64encode(b"\x89PNG\r\n\x1a\n").decode()}
        save = player_rpcs.rpc_capture_image(self.ctx)
        self.assertFalse(save({**screenshot, "instance": self.instance})["ok"])
        self.assertFalse(save(screenshot)["ok"])
        annotation = {"id": self.game, "png": screenshot["png"], "kind": "annotation"}
        self.assertFalse(save({**annotation, "instance": self.instance})["ok"])
        self.assertFalse(save({**annotation, "instance": None})["ok"])
        self.assertEqual(len(list((self.root / "captures").iterdir())), 1)
        fresh = self.call("prepare")["instance"]
        self.assertTrue(self.call("begin", instance=fresh)["ok"])
        self.assertTrue(save({**screenshot, "instance": fresh})["ok"])
        self.assertTrue(save({**annotation, "instance": fresh})["ok"])
        self.assertTrue(save(annotation)["ok"])

    def send(self, clip, data=None, at=0):
        return self.call("append", clip=clip, at=at, data=base64.b64encode(data or recording(3)).decode())

    def test_the_game_can_change_in_place_while_a_screenshot_is_staged(self):
        clip = self.call("begin")["clip"]
        write = captures.CaptureMedia.write

        def replace(game_image, chunk):
            write(game_image, chunk)
            layout.write_state(self.root, layout.IDENTITY_FILE, {"id": "cd" * 16})

        params = {"id": self.game, "kind": "screenshot", "png": base64.b64encode(b"\x89PNG\r\n\x1a\n").decode()}
        with mock.patch.object(captures.CaptureMedia, "write", replace):
            self.assertFalse(player_rpcs.rpc_capture_image(self.ctx)({**params, "instance": self.instance})["ok"])
        self.assertNotEqual(self.call("prepare")["instance"], self.instance)
        self.assertEqual(self.send(clip)["code"], "GAME_CHANGED")
        self.assertEqual(self.call("begin", last30=True)["code"], "GAME_CHANGED")
        self.assertFalse(list((self.root / "captures").glob("*.png")))

    def test_a_recording_becomes_a_capture_of_its_game(self):
        clip = self.call("begin")["clip"]
        self.assertEqual(self.send(clip), {"ok": True})
        saved = self.call("finish", clip=clip)
        self.assertEqual(Path(saved["path"]).parent, self.root / "captures")
        self.assertEqual([len(track.samples) for track in read(Path(saved["path"]).read_bytes())], [9, 6])
        self.assertEqual(self.call("finish", clip=clip), saved)
        self.assertEqual(self.send(clip)["code"], "OVER")

    def test_the_studio_profile_only(self):
        other = mock.Mock(profile_name="work", get_config=lambda key, default=None: True)
        for action in recording_rpcs.ACTIONS:
            self.assertEqual(self.call(action, other)["code"], "NOT_STUDIO")

    def test_last_30_uses_media_time_and_survives_a_restart(self):
        # Each test fragment has 50 ms of video. The buffer includes the whole fragment at its start.
        data = recording(621, start=3600)
        for recent, duration in ((False, 31.05), (True, 30)):
            with self.subTest(recent=recent):
                clip = self.call("begin", last30=recent)["clip"]
                self.assertTrue(self.send(clip, data)["ok"])
                with mock.patch.object(clips, "ABANDONED_SECONDS", -1):
                    clips.recover(self.root, self.game)
                saved = self.call("finish", clip=clip)
                picture, sound = read(Path(saved["path"]).read_bytes())
                self.assertEqual(picture.lasts, duration)
                if recent:
                    self.assertEqual(sound.lasts, 30)
                    self.assertEqual(picture.samples[0][0], -1.05)
                    self.assertEqual(sound.samples[0][0], -1.05)
                    self.assertEqual(picture.samples[63][:2], (0, b"picture 21 a"))
                else:
                    self.assertEqual(picture.samples[0][0], 0)

    def test_last_30_keeps_a_shorter_clip_from_the_start(self):
        clip = self.call("begin", last30=True)["clip"]
        self.assertTrue(self.send(clip, recording(3, start=80, sound_after=0.025))["ok"])
        picture, sound = read(Path(self.call("finish", clip=clip)["path"]).read_bytes())
        self.assertEqual((picture.samples[0][0], sound.samples[0][0]), (0, 0.025))
        self.assertEqual(picture.lasts, 0.15)

    def test_only_a_mac_recording_moves_the_sound_later(self):
        data = recording(3, start=80, sound_after=-0.025)
        for mac, first in ((True, 0.015), (False, -0.025), ("false", -0.025)):
            with self.subTest(mac=mac):
                clip = self.call("begin", mac=mac)["clip"]
                self.assertTrue(self.send(clip, data)["ok"])
                path = Path(self.call("finish", clip=clip)["path"])
                picture, sound = read(path.read_bytes())
                self.assertEqual((picture.samples[0][0], sound.samples[0][0]), (0, first))
                self.assertEqual(sound.samples[-1][1], b"sound 2 bc")

    def test_mac_replay_keeps_its_sound_offset_and_cutoff_through_recovery(self):
        clip = self.call("begin", last30=True, mac=True)["clip"]
        self.assertTrue(self.send(clip, recording(621, start=3600))["ok"])
        with mock.patch.object(clips, "ABANDONED_SECONDS", -1):
            clips.recover(self.root, self.game)
        path = Path(self.call("finish", clip=clip)["path"])
        picture, sound = read(path.read_bytes())
        self.assertEqual((picture.lasts, sound.lasts), (30, 30))
        self.assertEqual((picture.samples[0][0], sound.samples[0][0]), (-1.05, -1.01))

    def test_turning_the_hardware_tools_off_stops_a_recording_and_keeps_what_it_has(self):
        clip = self.call("begin")["clip"]
        self.send(clip)
        self.hardware = False
        self.assertEqual(self.call("prepare"), {"ok": True, "hardware_enabled": False})
        self.assertEqual(self.call("begin")["code"], "HARDWARE_DISABLED")
        self.assertEqual(self.send(clip)["code"], "HARDWARE_DISABLED")
        self.assertTrue(Path(self.call("finish", clip=clip)["path"]).is_file())

    def test_what_is_not_a_piece_or_a_game_is_refused(self):
        clip = self.call("begin")["clip"]
        long = "A" * (recording_rpcs.MAX_PIECE * 4 // 3 + 8)
        for piece in (
            {"at": 0},
            {"at": -1, "data": "AAAA"},
            {"at": "0", "data": "AAAA"},
            {"at": 0, "data": "?"},
            {"at": 0, "data": ""},
        ):
            self.assertEqual(self.call("append", clip=clip, **piece)["code"], "BAD_PARAMS", piece)
        self.assertEqual(self.call("append", clip=clip, at=0, data=long)["code"], "BAD_PARAMS")
        self.assertEqual(self.call("start")["code"], "BAD_PARAMS")
        self.assertEqual(self.call("begin", id="nowhere")["code"], "NO_GAME")
        self.assertEqual(self.call("finish", clip=clip)["code"], "NOTHING")

    def test_the_piece_limit_is_on_decoded_bytes(self):
        clip = self.call("begin")["clip"]
        with mock.patch.object(recording_rpcs, "MAX_PIECE", 4):
            self.assertEqual(self.send(clip, b"12345")["code"], "BAD_PARAMS")
            self.assertTrue(self.send(clip, b"1234")["ok"])

    def test_a_full_disk_is_said_in_its_own_words(self):
        full = OSError(28, "No space left on device")
        with mock.patch.object(clips, "append", side_effect=full):
            answer = self.send(self.call("begin")["clip"])
        self.assertEqual((answer["code"], answer["error"]), ("IO_ERROR", "No space left on device"))

    def test_listing_the_captures_saves_what_a_crash_left(self):
        self.send(self.call("begin")["clip"])
        listed = player_rpcs.rpc_captures(self.ctx)
        self.assertEqual(listed({"id": self.game})["captures"], [])
        with mock.patch.object(clips, "ABANDONED_SECONDS", -1):
            [capture] = listed({"id": self.game})["captures"]
        self.assertEqual(capture["kind"], "video")


if __name__ == "__main__":
    unittest.main()
