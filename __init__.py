"""HermRetro Desktop. Existing installations can also link this entry into their studio."""

from importlib.util import find_spec

from .backend.system.host_os import unsupported_reason

if reason := unsupported_reason():
    raise RuntimeError(reason)

if find_spec("hermes_sdk") is None:
    raise RuntimeError("HermRetro requires Hermes 1.1.0 or newer. Update Hermes first, then reopen it.")

from hermes_sdk import Plugin

from .backend.hermes import sdk
from .backend.features import FEATURES

plugin = Plugin()
sdk.bind(plugin, f"{__name__}.backend", FEATURES)
