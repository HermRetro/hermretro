"""Preflight tests use isolated games and a generated ROM. Never call hardware or a network."""

import base64
import os
import subprocess
import threading
import zlib
from concurrent.futures import Future, ThreadPoolExecutor
from pathlib import Path
from unittest.mock import patch

from backend.game import cartridge, game_cover, release
from backend.publish.gateway import discover
from backend.publish.gateway import discover_listing as listing
from backend.publish.gateway import discover_local as local
from backend.publish.gateway import publish_settle
from tests.backend.publish.publish_fakes import PublishBase
from tests.support import encode_png, make_rom


def program(code, *, fill=0, entry="00 c3 50 01", colour=True):
    """A ROM with a valid cartridge header and checksum, even for a broken program."""
    rom = bytearray(make_rom(kind=0, ram=0, fill=fill, colour=colour))
    rom[0x100:0x104] = bytes.fromhex(entry)
    body = bytes.fromhex(code)
    rom[0x150 : 0x150 + len(body)] = body
    rom[0x14E:0x150] = b"\0\0"
    rom[0x14E:0x150] = (sum(rom) & 65535).to_bytes(2, "big")
    return bytes(rom)


class DiscoverLocal(PublishBase):
    def setUp(self):
        super().setUp()
        self.rom = self.root / "build/game.gbc"
        self.enterContext(patch.object(local, "_SAMPLES", local.OrderedDict()))

    def test_static_is_a_warning_and_cached_only_for_this_revision(self):
        with patch.object(local, "_probe", return_value=("warning", "Check manually", ())) as probe:
            report = local.inspect(self.root)
            self.assertTrue(report["ok"], report)
            self.assertEqual(report["checks"][-1]["status"], "warning", report)
            self.assertEqual(local.inspect(self.root), report)
            probe.assert_called_once()
            self.rom.write_bytes(make_rom(fill=1))
            self.assertEqual(local.inspect(self.root)["checks"][0]["status"], "failed")
            probe.assert_called_once()
            self.rebuild()
            local.inspect(self.root)
            self.assertEqual(probe.call_count, 2)

    def test_invalid_builds_cannot_enter_emulator(self):
        with patch.object(local, "_probe") as probe:
            for rom in (make_rom(kind=0, size=65536, ram=0), make_rom(kind=0x19, ram=3), make_rom()[:-1]):
                self.rom.write_bytes(rom)
                self.rebuild()
                report = local.inspect(self.root)
                self.assertEqual(report["checks"][-1]["status"], "failed", report)
            probe.assert_not_called()

    def test_unavailable_or_timed_out_emulator_is_inconclusive(self):
        with patch.object(local, "_probe", side_effect=subprocess.TimeoutExpired("node", 5)):
            self.assertEqual(local.inspect(self.root)["checks"][-1]["status"], "warning")
        with patch.object(local, "_probe", return_value=("failed", "Crash", ())):
            self.assertEqual(local.inspect(self.root)["checks"][-1]["status"], "failed")

    def test_screenshot_is_a_160_by_144_png(self):
        frame = b"\xff\x00\xff\xff" * (160 * 144)
        width, height, pixels = game_cover.decode_png(base64.b64decode(local._png(frame)))
        self.assertEqual((width, height), (160, 144))
        self.assertEqual(pixels[-1], (255, 0, 255, 255))

    def test_discover_alone_blocks_provably_dead_starts_before_emulation(self):
        broken = (
            program("18 fe"),
            program("f3 00 c3 50 01"),
            program("18 02 00 00 f3 18 f9"),
            program("00 db"),
            program(""),
            program("", fill=255),
            program("00 ff 00 ff"),
            program("76", entry="c3 00 01 00"),
        )
        with patch.object(local, "_probe") as probe:
            for data in broken:
                with self.subTest(entry=data[0x100:0x104], code=data[0x150:0x157]):
                    self.assertTrue(cartridge.check_bytes(data)["ok"])
                    self.rom.write_bytes(data)
                    self.rebuild()
                    report = local.inspect(self.root)
                    check = report["checks"][-1]
                    self.assertEqual((check["name"], check["status"]), ("Startup", "failed"), check)
                    self.assertEqual(report["screenshots"], [])
            probe.assert_not_called()

    def test_startup_proof_stops_at_state_changes_and_the_fixed_bank_boundary(self):
        for code in ("76 18 fe", "fb 18 fe", "20 fe", "af 18 fe", "c3 00 40", "c3 ff 3f", "00 00 3e d3"):
            with self.subTest(code=code):
                self.assertIsNone(local._entry_problem(program(code)))
        data = bytearray(program("c3 fe 3f"))
        data[0x3FFE:0x4001] = bytes.fromhex("c3 50 01")
        self.assertIsNone(local._entry_problem(data))
        data = bytearray(program("ff"))
        data[0x38] = 0xC9  # RST 38h may jump to real code before the header.
        self.assertIsNone(local._entry_problem(data))

    def test_released_probe_input_and_unverified_module_are_rejected(self):
        node = local.node_discovery.find_node()
        if not node["ok"]:
            self.skipTest("Node.js 22 or newer is not installed")
        # Let the loader announce any attempt to instantiate bytes, even if the bytes
        # would also have failed WebAssembly validation in a real player.
        import tempfile

        scratch = Path(self.enterContext(tempfile.TemporaryDirectory()))
        script = scratch / "backend/publish/gateway/discover_probe.cjs"
        script.parent.mkdir(parents=True)
        script.write_bytes(Path(local.__file__).with_name(script.name).read_bytes())
        loader = scratch / "player/web/js/binjgb.js"
        loader.parent.mkdir(parents=True)
        loader.write_text("module.exports = () => process.exit(42)")
        for data in (make_rom(256 * 1024), b"HRP1" + bytes(98840) + make_rom()):
            result = subprocess.run([node["path"], str(script)], input=data, capture_output=True, timeout=5)
            self.assertEqual(result.returncode, 1)
            self.assertEqual(result.stdout, b"")

    def require_node(self):
        installed = os.environ.get("HERMRETRO_TEST_PLAYER_ROOT")
        if not installed:
            self.skipTest("Real player tests run with the prepared toolchain")
        self.enterContext(patch.dict(os.environ, GB_STUDIO_SETUP_ROOT=installed))
        self.assertTrue(local.player_runtime.prepare_demo())
        if not local.node_discovery.find_node()["ok"]:
            self.skipTest("Node.js 22 or newer is not installed")

    def test_real_bundled_player_samples_input_and_ignores_project_code_and_saves(self):
        self.require_node()
        data = local.player_runtime.demo()
        self.rom.write_bytes(data)
        (self.root / "build/web/js/binjgb.js").write_text("throw Error('project player loaded')")
        self.rom.with_suffix(".sav").write_bytes(b"private")
        self.rebuild()
        before = self.folder_bytes()
        report = local.inspect(self.root)
        check = report["checks"][-1]
        self.assertEqual((check["name"], check["status"]), ("Emulator", "passed"), check)
        shots = report["screenshots"]
        self.assertTrue(2 <= len(shots) <= 7)
        self.assertEqual(len(set(shots)), len(shots))
        for image in shots:
            original = game_cover.decode_png(base64.b64decode(image))
            self.assertEqual(original[:2], (160, 144))
            self.assertEqual(game_cover.decode_png(listing._screenshot(image)), original)
        self.assertEqual(self.folder_bytes(), before)

    def test_real_quiet_idle_and_disabled_display_are_manual_checks(self):
        self.require_node()
        for code in ("f3 af e0 40 3e 91 e0 40 18 fe", "f3 af e0 40 18 fe"):
            with self.subTest(code=code):
                self.rom.write_bytes(program(code))
                self.rebuild()
                report = local.inspect(self.root)
                check = report["checks"][-1]
                self.assertEqual((check["name"], check["status"]), ("Emulator", "warning"), check)
                self.assertIn("screen", check["message"])
                self.assertLessEqual(len(report["screenshots"]), 1)

    def test_changed_rom_or_source_during_probe_discards_the_report(self):
        for file in (self.rom, self.root / "project/scene.gbsres"):
            with self.subTest(file=file):
                self.rom.write_bytes(program("76" if file == self.rom else "af 76"))
                self.rebuild()

                def change(_data, path=file):
                    path.write_bytes(b"{} " if path != self.rom else program("fb 76"))
                    return "passed", "Changed", ("old-image",)

                with patch.object(local, "_probe", side_effect=change):
                    report = local.inspect(self.root)
                self.assertFalse(report["ok"], report)
                self.assertNotIn("screenshots", report)

    def test_concurrent_checks_share_the_run_and_retry(self):
        waiting = threading.Event()

        class Joined(Future):
            def result(self, timeout=None):
                waiting.set()
                return super().result(timeout=5)

        def run(_data):
            self.assertTrue(waiting.wait(5))
            return "failed", "Stopped", ()

        with patch.object(local, "Future", Joined), patch.object(local, "_probe", side_effect=run) as probe:
            with ThreadPoolExecutor(max_workers=2) as pool:
                first, second = pool.map(local.inspect, [self.root, self.root])
            self.assertEqual(first, second)
            self.assertEqual(first["checks"][-1]["status"], "failed", first)
            self.assertEqual(probe.call_count, 2)
        with patch.object(local, "_probe", side_effect=[("failed", "", ()), ("passed", "", ("image",))]) as probe:
            retried = local.inspect(self.root)
            self.assertEqual(retried["checks"][-1]["status"], "warning")
            self.assertEqual(retried["screenshots"], ["image"])
            self.assertEqual(local.inspect(self.root), retried)
            self.assertEqual(probe.call_count, 2)

    def test_links_special_files_and_oversized_rom_never_enter_the_emulator(self):
        original = self.rom.rename(self.home.base / "original.gbc")
        with patch.object(local, "_probe") as probe:
            self.rom.symlink_to(original)
            self.assertFalse(local.inspect(self.root)["ok"])
            self.rom.unlink()
            self.rom.hardlink_to(original)
            self.assertFalse(local.inspect(self.root)["ok"])
            self.rom.unlink()
            os.mkfifo(self.rom)
            self.assertFalse(local.inspect(self.root)["ok"])
            self.rom.unlink()
            with self.rom.open("wb") as handle:
                handle.truncate(cartridge.MAX_ROM_BYTES + 1)
            self.assertIn("8 MiB", local.inspect(self.root)["error"])
            probe.assert_not_called()

    def test_stage_rejects_bad_images_and_changed_bytes_without_partial_listing(self):
        copy = self.home.base / "staged"
        (copy / "build").mkdir(parents=True)
        relative = "build/game.gbc"
        (copy / relative).write_bytes(self.rom.read_bytes())
        shot = base64.b64encode((self.root / "cover.png").read_bytes()).decode()
        draft = dict(title="Test", description="Test", genre="Other", screenshots=[shot, "bad"], rights=True)
        with patch.object(local, "_probe") as probe:
            with self.assertRaises(listing.JobError):
                listing.stage(self.root, copy, relative, draft, "")
            probe.assert_not_called()
            self.assertFalse((copy / "discover").exists())
        draft["screenshots"] = [shot] * 3

        def replace_staged_rom(_data):
            (copy / relative).write_bytes(make_rom(fill=1))
            return "passed", "", ()

        with patch.object(local, "_probe", side_effect=replace_staged_rom):
            with self.assertRaisesRegex(listing.JobError, "changed"):
                listing.stage(self.root, copy, relative, draft, "")
            self.assertFalse((copy / "discover").exists())
        (copy / relative).write_bytes(self.rom.read_bytes())
        with patch.object(listing, "_screenshot", wraps=listing._screenshot) as decode:
            self.assertEqual(listing.stage(self.root, copy, relative, draft, ""), [listing.LISTING, *listing.SHOTS])
            decode.assert_called_once()

    def test_the_record_names_only_the_newest_listing_and_its_files(self):
        payload = {name: name for name in ("README.md", "game.json", "build/game.gbc", "cover.png", "LICENSE")}
        listing_files = {listing.LISTING: "text", "discover/01.png": "shot"}

        def finished(number, files):
            pending = {
                "repo": "pixel-maker/Space-Game", "repoId": 77, "branch": "main", "commit": str(number) * 40,
                "tag": f"v0.0.{number}", "version": f"0.0.{number}", "payload": "digest", "files": files,
                "release": {"version": f"0.0.{number}", "notes": "Update.", "fields": {}, "date": "2026-12-10"},
            }  # fmt: skip
            publish_settle.finish(self.root, pending)
            return release.published(self.root)

        self.assertNotIn("listed", finished(1, payload))
        self.assertNotIn("listed", finished(2, {**payload, **listing_files}))
        kept = {name: payload[name] for name in ("build/game.gbc", "cover.png", "LICENSE")}
        expected = {"commit": "2" * 40, "version": "0.0.2", "files": {**kept, **listing_files}}
        self.assertEqual(finished(3, payload)["listed"], expected)
        self.assertEqual(finished(4, payload)["listed"], expected)
        self.assertNotIn("listed", finished(5, {**payload, **listing_files}))
        self.assertEqual(finished(6, payload)["listed"]["commit"], "5" * 40)

    def test_inconclusive_runs_are_not_cached(self):
        for status in ("failed", "unavailable"):
            with patch.object(local, "_probe", side_effect=[("unavailable", "", ()), (status, "", ())]):
                self.assertEqual(local.inspect(self.root)["checks"][-1]["status"], "warning")
        self.assertFalse(local._SAMPLES)

    def test_one_transition_then_idle_warns_and_keeps_both_screenshots(self):
        self.require_node()
        data = program(
            "f3af e040 3ee4 e047 3eaa ea0080 3e91 e040 16 05 01 00 00 0b 78 b1 20 fb 15 20 f5 3e1b e047 18fe",
            colour=False,
        )
        status, _, images = local._probe(data)
        self.assertEqual((status, len(images)), ("warning", 2))

    def test_real_static_picture_is_retained_and_runtime_crash_is_retried(self):
        self.require_node()
        # Monochrome stripes, then idle. A single picture can still be selected.
        static = program("f3 af e040 3ee4 e047 3eaa ea0080 3e91 e040 18fe", colour=False)
        status, _, images = local._probe(static)
        self.assertEqual((status, len(images)), ("warning", 1))
        self.rom.write_bytes(program("3e 01 d3"))
        self.rebuild()
        with patch.object(local, "_probe", wraps=local._probe) as probe:
            check = local.inspect(self.root)["checks"][-1]
            self.assertEqual((check["name"], check["status"]), ("Emulator", "failed"))
            self.assertEqual(probe.call_count, 2)

    def test_linked_plugin_uses_the_real_path_for_the_restricted_player(self):
        self.require_node()
        plugin = self.root.parent / "linked-plugin"
        plugin.symlink_to(local.paths.PLUGIN_ROOT, target_is_directory=True)
        with patch.object(local, "__file__", str(plugin / "backend/publish/gateway/discover_local.py")):
            self.assertEqual(local._probe(program("3e 01 18 fe"))[0], "warning")

    def test_only_rom_bytes_reach_the_bundled_player_in_a_restricted_process(self):
        data = self.rom.read_bytes()
        runtime = {"ok": True, "path": "/bin/node", "version": "24.0.0"}
        with (
            patch.object(local.player_runtime, "runtime", return_value=b"module"),
            patch.object(local.node_discovery, "find_node", return_value=runtime),
            patch.object(local.subprocess, "run", return_value=subprocess.CompletedProcess([], 0, b"partial")) as run,
        ):
            self.assertEqual(local._probe(data)[0], "unavailable")
        (command,) = run.call_args.args
        options = run.call_args.kwargs
        self.assertEqual(options["input"], b"HRP1module" + data)
        self.assertEqual(options["cwd"], local.paths.PLUGIN_ROOT)
        self.assertEqual(options["env"], {})
        self.assertEqual(options["timeout"], 5)
        self.assertIn("--permission", command)
        self.assertIn("--disallow-code-generation-from-strings", command)
        self.assertEqual(
            [arg for arg in command if arg.startswith("--allow-")],
            [f"--allow-fs-read={local.paths.PLUGIN_ROOT / 'player/web/js'}"],
        )
        self.assertTrue(command[-1].endswith("/backend/publish/gateway/discover_probe.cjs"))

    def test_saved_screenshots_come_first_newest_first_and_only_in_the_listing_size(self):
        captures = self.root / "captures"
        captures.mkdir()

        def shot(shade):
            return local._png(bytes((shade, shade, shade, 255)) * (160 * 144))

        def save(name, data, taken):
            (captures / name).write_bytes(data)
            os.utime(captures / name, (taken, taken))

        for age in range(12):
            save(f"{age}.png", base64.b64decode(shot(age)), 1_000 - age)
        newest = base64.b64decode(shot(0))
        save("same picture.png", newest, 1_001)
        save("clip.mp4", b"video", 1_002)
        save("asked about.png", base64.b64decode(shot(100)), 1_005)
        (captures / "asked about.png.json").write_text('{"kind": "annotation"}')
        save("cut off.png", newest[:60], 1_003)
        save("super game boy.png", encode_png(256, 224, lambda x, y: (100, 50, 25, 255)), 1_004)
        with patch.object(local, "_probe", return_value=("passed", "Sampled", (shot(200),))):
            report = discover.handle(self.root, {"action": "discoverCheck"})
        self.assertEqual(report["screenshots"], [listing.picker_image(shot(shade)) for shade in (*range(9), 200)])

    def test_duplicate_screenshots_only_need_one_directory_scan(self):
        folder = self.root / "captures"
        folder.mkdir()
        picture = local._png(bytes((80, 150, 200, 255)) * (160 * 144))
        for number in range(15):
            (folder / f"{number}.png").write_bytes(base64.b64decode(picture))
        with patch.object(os, "scandir", wraps=os.scandir) as scan:
            self.assertEqual(listing.saved_screenshots(self.root), [listing.picker_image(picture)])
        self.assertEqual(scan.call_count, 1)

    def test_saved_screenshots_skip_recent_repeats_per_scan_and_merge_equivalent_pixels(self):
        def frame(shade, alpha=255):
            return local._png(bytes((shade, 0, 0, alpha)) * (160 * 144))

        first, second = frame(10), frame(20)
        expected = [listing.picker_image(shot) for shot in (first, second)]
        # The published RGB image and local RGBA capture have different bytes but the same pixels.
        images = [base64.b64decode(shot) for shot in (first, frame(20, 0), second, expected[0])]
        images.append(b"broken")
        with (
            patch.object(listing, "screenshot_bytes", return_value=images * 3),
            patch.object(listing, "_normalize", wraps=listing._normalize) as normalize,
        ):
            for _ in range(2):
                self.assertEqual(listing.saved_screenshots(self.root), expected)
        self.assertEqual(normalize.call_count, 2 * len(images))

    def test_large_inputs_do_not_displace_recent_frames_or_bypass_normalization(self):
        frame = local._png(bytes((80, 150, 200, 255)) * (160 * 144))
        other = local._png(bytes((40, 10, 30, 255)) * (160 * 144))
        data = base64.b64decode(frame)
        large = base64.b64decode(other).ljust(game_cover.MAX_COVER_BYTES - 1, b"x")
        variants = [large + bytes([i]) for i in range(listing.SAVED_SHOTS)]
        images = [data, *variants, data]
        expected = [listing.picker_image(shot) for shot in (frame, other)]
        with (
            patch.object(listing, "screenshot_bytes", return_value=images),
            patch.object(listing, "_normalize", wraps=listing._normalize) as normalize,
        ):
            self.assertEqual(listing.saved_screenshots(self.root), expected)
        self.assertEqual(normalize.call_count, 1 + len(variants))

    def test_probe_png_requires_complete_bounded_opaque_pixels(self):
        frame = b"\xff\0\0\xff" * (160 * 144)
        png = base64.b64decode(local._png(frame))
        rows = (b"\0" + frame[:640]) * 144
        for compressed in (zlib.compress(rows)[:-1], zlib.compress(rows + b"x"), zlib.compress(bytes(len(rows)))):
            damaged = png[:33] + listing._chunk(b"IDAT", compressed) + png[-12:]
            with self.assertRaises(listing.JobError):
                listing._screenshot(base64.b64encode(damaged).decode())
