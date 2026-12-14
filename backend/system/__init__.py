"""The machine, shared by every feature and the broker. Stdlib only; imports nothing of ours outside itself.

Features may import ``capture_lock``, ``capture_staging``, ``engine_check``, ``engine_tree``, ``events``,
``file_identity``, ``fingerprint``, ``flags``, ``hermes_home``, ``host_os``, ``locks``, ``node_discovery``, ``paths``,
``profiles``, ``safe_io`` and ``trash``.
"""

__all__ = [
    "capture_lock",
    "capture_staging",
    "engine_check",
    "engine_tree",
    "events",
    "file_identity",
    "fingerprint",
    "flags",
    "hermes_home",
    "host_os",
    "locks",
    "node_discovery",
    "paths",
    "profiles",
    "safe_io",
    "trash",
]
