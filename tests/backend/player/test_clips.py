import fcntl
import hashlib
import json
import os
import subprocess
import sys
import unittest
from pathlib import Path
from unittest import mock

from backend.player import PlayerError, captures, captures_paused, clips
from tests.backend.player.mp4_files import HEADER, read, recording
from tests.support import isolated_home

GAME = "aaa111aaa111"
QUIET = clips.ABANDONED_SECONDS + 5
DIED = 9
ROOT = Path(__file__).resolve().parents[3]
# Saves a clip and dies at a call of the named function (os._exit: no cleanup, as a killed gateway).
CHILD = f"""
import os, pkgutil, sys
from pathlib import Path
from unittest import mock
from backend.player import clips
root, game, clip, name, calls = sys.argv[1:]
owner, _, function = ("backend.player." + name).rpartition(".")
real = getattr(pkgutil.resolve_name(owner), function)
answers = [real] * int(calls) + [lambda *_args, **_kwargs: os._exit({DIED})]
with mock.patch(owner + "." + function, lambda *args, **kwargs: answers.pop(0)(*args, **kwargs)):
    clips.finish(Path(root), game, clip)
"""


class ClipsTest(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base
        self.root = self.base / "Comet"
        self.root.mkdir()

    def record(self, fragments=3, size=None):
        clip = clips.begin(self.root, GAME)
        clips.append(self.root, GAME, clip, 0, recording(fragments)[:size])
        return clip

    def folder(self, clip):
        return self.root / "captures" / (clips.FOLDER + clip)

    def left_behind(self, clip, seconds=QUIET):
        folder = self.folder(clip)
        for path in (*folder.iterdir(), folder):
            at = path.stat().st_mtime - seconds
            os.utime(path, (at, at))

    def saved(self, root=None):
        """Each saved clip by its id. Nothing else is left in the captures folder."""
        folder = (root or self.root) / "captures"
        found = {}
        for path in folder.glob("*.mp4"):
            sidecar = json.loads(path.with_name(path.name + ".json").read_bytes())
            self.assertEqual(sidecar["sha256"], hashlib.sha256(path.read_bytes()).hexdigest())
            found[sidecar["clip"]] = (path, sidecar)
        self.assertEqual(len(list(folder.iterdir())), 2 * len(found))
        return found

    def test_pieces_become_an_ordinary_video_among_the_captures(self):
        clip, data = clips.begin(self.root, GAME), recording(3)
        ends = [len(recording(n)) for n in range(4)]
        for start, end in zip([0, *ends], ends, strict=False):
            clips.append(self.root, GAME, clip, start, data[start:end])
        self.assertEqual(captures.list_captures(self.root, GAME), [], "nothing shows before it is whole")
        path = clips.finish(self.root, GAME, clip)
        self.assertEqual([len(track.samples) for track in read(Path(path).read_bytes())], [9, 6])
        [(kept, sidecar)] = self.saved().values()
        self.assertEqual((str(kept), sidecar["kind"], sidecar["clip"]), (path, "video", clip))
        self.assertEqual([(c["path"], c["kind"]) for c in captures.list_captures(self.root, GAME)], [(path, "video")])

    def test_a_piece_or_a_finish_sent_again_changes_nothing(self):
        clip, data = self.record(), recording(3)
        for at in (0, 100):
            clips.append(self.root, GAME, clip, at, data[at:])
        path = clips.finish(self.root, GAME, clip)
        self.assertEqual(clips.finish(self.root, GAME, clip), path)
        self.assertEqual([len(track.samples) for track in read(Path(path).read_bytes())], [9, 6])
        self.assertEqual(list(self.saved()), [clip])

    def test_a_piece_with_a_hole_before_it_or_after_the_end_is_refused(self):
        clip = self.record()
        with self.assertRaisesRegex(clips.ClipError, "missing"):
            clips.append(self.root, GAME, clip, len(recording(3)) + 1, b"x")
        with mock.patch.object(clips, "MAX_BYTES", 10), self.assertRaisesRegex(clips.ClipError, "too large"):
            clips.append(self.root, GAME, clip, 0, b"x" * 11)
        clips.finish(self.root, GAME, clip)
        for ended in (clip, "0" * 32):
            with self.subTest(clip=ended), self.assertRaises(clips.ClipError) as raised:
                clips.append(self.root, GAME, ended, 0, b"x")
            self.assertEqual(raised.exception.code, "OVER")

    def test_a_retry_can_complete_a_partial_write_but_cannot_change_a_stored_piece(self):
        data = recording(3)
        clip = self.record(size=len(data) - 5)
        at = len(data) - 20
        with self.assertRaises(clips.ClipError) as refused:
            clips.append(self.root, GAME, clip, at, b"wrong")
        self.assertEqual(refused.exception.code, "OVER")
        clips.append(self.root, GAME, clip, at, data[at:])
        self.assertEqual((self.folder(clip) / "pieces").read_bytes(), data)

    def test_a_clip_is_named_by_its_id_never_by_a_path(self):
        clip, elsewhere = self.record(), self.root / "src" / "pieces"
        elsewhere.parent.mkdir()
        elsewhere.write_bytes(b"source")
        with self.assertRaises(clips.ClipError):
            clips.append(self.root, GAME, f"{clip}/../../src", 0, b"x")
        with self.assertRaises(clips.ClipError):
            clips.finish(self.root, GAME, f"{clip}/../../src")
        self.assertEqual(elsewhere.read_bytes(), b"source")

    def test_a_gateway_killed_at_any_step_of_saving_leaves_one_clip(self):
        steps = (
            ("clips.fcntl.flock", 0),
            ("clips.staging.unlink", 0),
            ("mp4.make_ordinary", 0),
            ("captures.rename_unoccupied", 0),
            ("captures.rename_unoccupied", 1),
            ("clips.shutil.rmtree", 0),
        )
        killed = [(self.record(), step) for step in steps]
        children = [
            subprocess.Popen([sys.executable, "-c", CHILD, str(self.root), GAME, clip, name, str(calls)], cwd=ROOT)
            for clip, (name, calls) in killed
        ]
        for child, (clip, step) in zip(children, killed, strict=True):
            with self.subTest(step=step):
                self.assertEqual(child.wait(60), DIED)
                self.left_behind(clip)
        clips.recover(self.root, GAME)
        saved = {c["clip"]: c["path"] for c in captures.list_captures(self.root, GAME)}
        self.assertEqual(len(list((self.root / "captures").glob("*.mp4"))), len(steps))
        for clip, step in killed:
            with self.subTest(step=step):
                self.assertEqual([len(t.samples) for t in read(Path(saved[clip]).read_bytes())], [9, 6])
                self.assertEqual(clips.finish(self.root, GAME, clip), saved[clip])
                self.assertFalse(self.folder(clip).exists())
        self.assertEqual(set(self.saved()), set(saved), "no stray sidecar after a crash between renames")

    def test_recovery_refuses_shared_or_oversized_files(self):
        clip = self.record()
        elsewhere = self.root / "source"
        elsewhere.hardlink_to(self.folder(clip) / "pieces")
        with self.assertRaises(OSError):
            clips.append(self.root, GAME, clip, len(recording(3)), b"extra")
        self.left_behind(clip)
        with self.assertLogs("backend.player.clips", level="WARNING"):
            clips.recover(self.root, GAME)
        self.assertEqual(elsewhere.read_bytes(), recording(3))
        self.assertEqual(captures.list_captures(self.root, GAME), [])
        large = self.record()
        with mock.patch.object(clips, "MAX_BYTES", 20), self.assertRaisesRegex(clips.ClipError, "too large"):
            clips.finish(self.root, GAME, large)
        clips.finish(self.root, GAME, large)

    def test_retry_leaves_other_captures_and_their_metadata_alone(self):
        clip = self.record()
        folder = self.folder(clip)
        (folder / "pieces").rename(folder / "media")
        for name, value in (("other", {"clip": "elsewhere"}), ("different", {"game": "elsewhere"}), ("taken", {})):
            target = folder.parent / (name + ".mp4")
            record = {"game": GAME, "clip": clip, "media": target.name, **value}
            (folder.parent / (target.name + ".json")).write_text(json.dumps(record))
        (folder.parent / "taken.mp4").write_bytes(b"already there")
        clips.finish(self.root, GAME, clip)
        for name in ("other", "different", "taken"):
            self.assertTrue((folder.parent / (name + ".mp4.json")).exists())
        self.assertEqual((folder.parent / "taken.mp4").read_bytes(), b"already there")

    def test_nothing_is_kept_of_a_recording_without_a_whole_fragment(self):
        for size in (0, 10, len(HEADER), len(recording(1)) - 1):
            with self.subTest(size=size), self.assertRaises(clips.ClipError) as raised:
                clips.finish(self.root, GAME, self.record(1, size))
            self.assertEqual(raised.exception.code, "NOTHING")
        self.assertEqual(self.saved(), {})

    def test_only_a_clip_that_went_quiet_is_recovered_with_the_time_of_its_last_piece(self):
        quiet, running = self.record(), self.record()
        self.left_behind(quiet)
        last = (self.folder(quiet) / "pieces").stat().st_mtime
        clips.recover(self.root, GAME)
        self.assertTrue((self.folder(running) / "pieces").is_file())
        clips.finish(self.root, GAME, running)
        sidecar = self.saved()[quiet][1]
        self.assertAlmostEqual(captures.datetime.fromisoformat(sidecar["createdAt"]).timestamp(), last, delta=0.01)
        self.assertEqual([c["clip"] for c in captures.list_captures(self.root, GAME)], [running, quiet])

    def test_one_that_cannot_be_recovered_stays_and_hides_no_other(self):
        broken, fine = self.record(), self.record()
        (self.root / "captures" / (clips.FOLDER + "file")).touch()
        (self.folder(broken) / "pieces").chmod(0o000)
        for clip in (broken, fine):
            self.left_behind(clip)
        with self.assertLogs("backend.player.clips", level="WARNING"):
            clips.recover(self.root, GAME)
        self.assertEqual([c["clip"] for c in captures.list_captures(self.root, GAME)], [fine])
        (self.folder(broken) / "media").chmod(0o600)
        self.left_behind(broken)
        with self.assertLogs("backend.player.clips", level="WARNING"):
            clips.recover(self.root, GAME)
        self.assertEqual({c["clip"] for c in captures.list_captures(self.root, GAME)}, {broken, fine})

    def test_recovery_does_not_end_a_recording_that_resumed_while_waiting_for_the_lock(self):
        clip = self.record(1)
        self.left_behind(clip)
        save = clips._save

        def after_an_append(*args, **kwargs):
            at = len(recording(1))
            clips.append(self.root, GAME, clip, at, recording(2)[at:])
            return save(*args, **kwargs)

        with mock.patch.object(clips, "_save", after_an_append):
            clips.recover(self.root, GAME)
        at = len(recording(2))
        clips.append(self.root, GAME, clip, at, recording(3)[at:])
        self.assertEqual([len(t.samples) for t in read(Path(clips.finish(self.root, GAME, clip)).read_bytes())], [9, 6])

    def test_a_clip_being_saved_is_left_to_whoever_saves_it(self):
        clip = self.record()
        with captures.staging.open_directory(self.folder(clip)) as elsewhere:
            fcntl.flock(elsewhere, fcntl.LOCK_EX)
            with self.assertRaises(clips.ClipError) as raised:
                clips.finish(self.root, GAME, clip)
        self.assertEqual(raised.exception.code, "BUSY")
        clips.finish(self.root, GAME, clip)

    def test_a_clip_moves_with_its_game(self):
        clip = self.record()
        moved = self.base / "Comet 2"
        self.root.rename(moved)
        self.root.mkdir()
        with self.assertRaises(clips.ClipError) as raised:
            clips.append(self.root, GAME, clip, 0, b"x")
        self.assertEqual(raised.exception.code, "OVER")
        clips.finish(moved, GAME, clip)
        self.assertEqual(list(self.saved(moved)), [clip])
        self.assertEqual(list(self.root.iterdir()), [])

    def test_a_game_replaced_while_its_clip_is_saved_gets_none_of_it(self):
        clip, moved = self.record(), self.base / "Comet 2"
        index = clips.mp4.make_ordinary

        def replaced(stream, **options):
            if self.root.joinpath("captures").exists():
                self.root.rename(moved)
                self.root.mkdir()
            return index(stream, **options)

        with mock.patch.object(clips.mp4, "make_ordinary", replaced), self.assertRaises(PlayerError):
            clips.finish(self.root, GAME, clip)
        self.assertEqual(list(self.root.iterdir()), [])
        clips.finish(moved, GAME, clip)
        self.assertEqual(list(self.saved(moved)), [clip])

    def test_a_reset_while_a_clip_is_saved_wins(self):
        clip = self.record()
        index = clips.mp4.make_ordinary

        def reset(stream, **options):
            with captures_paused():
                pass
            return index(stream, **options)

        with mock.patch.object(clips.mp4, "make_ordinary", reset), self.assertRaisesRegex(PlayerError, "reset"):
            clips.finish(self.root, GAME, clip)
        self.assertEqual(captures.list_captures(self.root, GAME), [])

    def test_the_demo_keeps_its_clips_in_the_library(self):
        root = captures.demo_captures_root()
        clip = clips.begin(root, "demo")
        clips.append(root, "demo", clip, 0, recording(1))
        self.assertEqual(Path(clips.finish(root, "demo", clip)).parent, root / "captures" / "demo")


if __name__ == "__main__":
    unittest.main()
