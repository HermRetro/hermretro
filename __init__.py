"""HermRetro Desktop. Existing installations can also link this entry into their studio."""

from .backend.system.host_os import unsupported_reason

if reason := unsupported_reason():
    raise RuntimeError(reason)

from hermes_sdk import Plugin

from .backend.hermes import sdk
from .backend.features import FEATURES

plugin = Plugin()
sdk.bind(plugin, f"{__name__}.backend", FEATURES)
