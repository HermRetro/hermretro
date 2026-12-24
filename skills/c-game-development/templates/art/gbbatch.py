"""Stage generated files together in a project script. A hand edit always wins."""

from hashlib import sha256
from pathlib import Path


def publish(outputs, *, previous=None, dry_run=False):
    """Use the last successful 'hashes' as previous. No receipt is trusted to select a path."""
    if not 1 <= len(outputs) <= 128:
        raise ValueError("Supply 1–128 outputs")
    pending = {}
    hashes = {}
    seen = set()
    directories = set()
    for name, value in outputs.items():
        path = Path(name)
        if (len(path.parts) < 2 or path.parts[0] not in ("src", "art", "assets", "scratch")
                or str(path) != name or name.casefold() in seen
                or any(p.startswith(".") for p in path.parts)
                or any(p.is_symlink() for p in (path, *path.parents))):
            raise ValueError(f"Use distinct project output paths: {name}")
        parents = {str(parent).casefold() for parent in path.parents}
        if name.casefold() in directories or seen & parents or any(
                parent.exists() and not parent.is_dir() for parent in path.parents):
            raise ValueError(f"Output path conflicts with a file: {name}")
        directories.update(parents)
        seen.add(name.casefold())
        data = value.encode() if isinstance(value, str) else value
        if not isinstance(data, bytes):
            raise ValueError(f"Supply text or bytes for {name}")
        hashes[name] = sha256(data).hexdigest()
        if path.exists():
            old = sha256(path.read_bytes()).hexdigest()
            if hashes[name] == old:
                continue
            if old != (previous or {}).get(name):
                raise ValueError(f"Keep edits to {name}. Choose another output.")
        pending[path] = data
    if not dry_run:
        for path, data in pending.items():
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(data)
    return {"changed": list(map(str, pending)), "bytes": sum(map(len, pending.values())), "hashes": hashes}
