"""Shared base exception for structured (code, message) errors."""

from __future__ import annotations


class CodedError(Exception):
    """An error carrying a machine-readable ``code`` alongside its user-facing message."""

    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code
        self.message = message
