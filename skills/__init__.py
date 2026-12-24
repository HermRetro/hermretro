"""Studio entry. Share the installing package's backend in this profile's module namespace."""

from importlib.util import find_spec
from pathlib import Path

if find_spec("hermes_sdk") is None:
    raise RuntimeError("HermRetro requires Hermes 1.1.0 or newer. Update Hermes first, then reopen it.")

from hermes_sdk import Plugin

__path__.append(str(Path(__file__).resolve().parents[1]))

from .backend.hermes import sdk
from .backend.features import FEATURES

plugin = Plugin()
sdk.bind(plugin, f"{__name__}.backend", FEATURES, studio_package=True)
