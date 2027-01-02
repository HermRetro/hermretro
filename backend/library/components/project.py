"""Serialize component operations on the selected game directory."""

from __future__ import annotations

import fcntl
import os
from contextlib import contextmanager

from ...system import capture_staging


@contextmanager
def locked(root):
    with capture_staging.open_path(root) as parent:
        directory = os.open(".", capture_staging.READ_DIRECTORY, dir_fd=parent)
        try:
            fcntl.flock(directory, fcntl.LOCK_EX | fcntl.LOCK_NB)
            yield
        finally:
            os.close(directory)
