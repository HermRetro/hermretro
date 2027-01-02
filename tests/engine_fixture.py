"""The test worker is staged by tools/engine/test_package.py, outside the shipped plugin."""

from backend.system import paths

ENGINE = paths.PLUGIN_ROOT / ".dev/engine-tests/extensions/runtimes" / ("hermretro-" + paths.ENGINE_IDENTITY)


def expose_worker_scripts():
    """Use the recording format shipped with the reviewed test worker."""
    import sys

    if not (ENGINE / "scripts/emulator_worker/recording.py").is_file():
        raise RuntimeError("Prepare the engine test fixture with python tools/dev setup")
    if str(ENGINE) not in sys.path:
        sys.path.insert(0, str(ENGINE))
