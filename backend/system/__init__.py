"""The machine, shared by every feature and the broker. Stdlib only; imports nothing of ours outside itself.

Features may import ``capture_lock``, ``capture_staging``, ``engine_api``, ``engine_check``, ``engine_tree``, ``engines``, ``errors``,
``events``, ``extensions``, ``file_identity``, ``fingerprint``, ``flags``, ``hermes_home``, ``host_os``, ``locks``, ``modretro``, ``node_discovery``, ``official_engines``,
``paths``, ``profiles``, ``safe_io``, ``script_runner`` and ``trash``.
"""

__all__ = [
    "capture_lock",
    "capture_staging",
    "engine_api",
    "engine_check",
    "engine_tree",
    "engines",
    "errors",
    "events",
    "extensions",
    "file_identity",
    "fingerprint",
    "flags",
    "hermes_home",
    "host_os",
    "locks",
    "modretro",
    "node_discovery",
    "official_engines",
    "paths",
    "profiles",
    "safe_io",
    "script_runner",
    "trash",
]
