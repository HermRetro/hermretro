"""Install copies with private receipts. A receipt alone never authorizes deletion."""

from __future__ import annotations

import fcntl
import hashlib
import json
import os
import re
from contextlib import contextmanager
from pathlib import Path

from ...game import descriptors
from ...system import capture_staging, engines
from .. import source_files, workspace
from .catalog import GENERATORS, LIMIT, check_collisions, filenames, key, names, snapshot


@contextmanager
def locked(root):
    with capture_staging.open_path(root) as parent:
        directory = os.open(".", capture_staging.READ_DIRECTORY, dir_fd=parent)
        try:
            fcntl.flock(directory, fcntl.LOCK_EX | fcntl.LOCK_NB)
            yield
        finally:
            os.close(directory)


def receipt(files, dependencies):
    return {
        "files": {p: hashlib.sha256(text.encode()).hexdigest() for p, text in files.items()},
        "dependencies": list(dependencies),
    }


def read_receipts(path):
    try:
        data = source_files.read(path, LIMIT)
    except FileNotFoundError:
        return {}, None
    records = json.loads(data)
    if not isinstance(records, dict) or len(records) > 128:
        raise ValueError("Invalid component records.")
    for name, record in records.items():
        key(name)
        names(record["dependencies"], empty=True)
        files = record["files"]
        if not isinstance(files, dict):
            raise ValueError("Invalid component file list.")
        if name == "pixel_art" or (name in GENERATORS and any(p.startswith("art/") for p in files)):
            if files.keys() != set(GENERATORS[name]):
                raise ValueError("Invalid art toolkit receipt.")
        else:
            filenames(list(record["files"]))
        if not all(re.fullmatch("[0-9a-f]{64}", digest) for digest in record["files"].values()):
            raise ValueError("Invalid component file digest.")
    check_collisions({name: r["files"] for name, r in records.items()})
    return records, hashlib.sha256(data).digest()


class Project:
    def __init__(self, root, catalog, authorize):
        self.root = root
        self.catalog = catalog
        self.authorize = authorize
        self.path = root / ".hermretro/components.json"
        self.records, self.original = read_receipts(self.path)

    def commit(self):
        data = json.dumps(self.records, sort_keys=True).encode()
        if len(data) > LIMIT or len(self.records) > 128:
            raise ValueError("Too many installed component files.")
        source_files.write(self.path, data, self.original)

    def read(self, path):
        target = self.root / path
        if not workspace.allowed(self.root, engines.HERMRETRO, str(target)):
            raise ValueError(f"Cannot read {path} in this game.")
        return source_files.read(target)

    def status(self, record):
        changed = {}
        for path, digest in record["files"].items():
            if not os.path.lexists(self.root / path):
                changed[path] = "missing"
            elif hashlib.sha256(self.read(path)).hexdigest() != digest:
                changed[path] = "edited"
        return changed

    def listing(self):
        return {name: self.status(record) or "clean" for name, record in self.records.items()}

    def validate(self, pending=()):
        issues = []
        for name, record in self.records.items():
            for path, state in self.status(record).items():
                if state == "missing" and path not in pending:
                    issues.append(f"{name}: restore {path} with component_add.")
            for dep in record["dependencies"]:
                if dep not in self.records:
                    issues.append(f"{name} needs {dep}.")
            if name == "save":
                (descriptor,) = descriptors.project_entries(self.root)[0]
                if json.loads(self.read(descriptor)).get("saveKiB") not in (8, 32, 128):
                    issues.append("save needs saveKiB 8, 32 or 128 in gbdk.json.")
        return issues

    def save(self, name, description, files, dependencies=None):
        sources = {}
        budget = LIMIT
        for path in filenames(files):
            data = self.read(path)
            budget -= len(data)
            if budget < 0:
                raise ValueError("Choose up to 256 KiB of source.")
            sources[path] = data.decode()
        item = snapshot(description, sources, dependencies if dependencies is not None else [])
        self.authorize(sources)
        self.catalog.save(key(name), item)
        return {"local": name}

    def preview(self, requested):
        changes, usage = self.plan(requested)
        return {"files": list(changes), "components": list(usage), "issues": self.validate(changes)}

    def plan(self, requested):
        resolved = self.catalog.resolve(names(requested))
        check_collisions(resolved)
        check_collisions({**{n: r["files"] for n, r in self.records.items()}, **resolved})
        changes = {}
        usage = {}
        for name, files in resolved.items():
            meta, _ = self.catalog.get(name)
            record = receipt(files, meta.dependencies)
            previous = self.records.get(name)
            if previous and previous != record:
                raise ValueError(f"{name} differs from this library version. Keep the game copy.")
            usage[name] = meta.use
            for path, text in files.items():
                if os.path.lexists(self.root / path):
                    if previous:
                        self.read(path)
                        continue
                    raise ValueError(f"{path} already exists. Keep or rename it first.")
                changes[path] = text.encode()
            self.records[name] = record
        return changes, usage

    def add(self, requested):
        changes, usage = self.plan(requested)
        issues = self.validate(changes)
        self.authorize(changes)
        created = {}
        try:
            for path, data in changes.items():
                source_files.write(self.root / path, data)
                created[path] = data
            self.commit()
        except Exception:
            for path, data in created.items():
                source_files.remove(self.root / path, data)
            raise
        return {"added": list(changes), "use": usage, "issues": issues}

    def remove(self, name):
        record = self.records.get(key(name))
        if not record:
            raise ValueError(f"{name} is not installed.")
        for other, item in self.records.items():
            if name in item["dependencies"]:
                raise ValueError(f"{other} still needs {name}.")
        meta, files = self.catalog.get(name)
        if record != receipt(files, meta.dependencies) or "edited" in self.status(record).values():
            raise ValueError(f"{name} differs from the library. Keep the edited files.")
        present = {p: text.encode() for p, text in files.items() if os.path.lexists(self.root / p)}
        if present:
            self.check_references(files)
        self.authorize(files)
        del self.records[name]
        removed = {}
        try:
            for path, data in present.items():
                source_files.remove(self.root / path, data)
                removed[path] = data
            self.commit()
        except Exception:
            for path, data in removed.items():
                source_files.write(self.root / path, data)
            raise
        return {"removed": name}

    def check_references(self, files):
        if all(path.startswith("art/") for path in files):
            self.check_art_references(files)
            return
        folder = self.root / "src"
        if not workspace.searchable(self.root, engines.HERMRETRO, str(folder)):
            raise ValueError("Cannot check references throughout src/.")
        includes = {Path(p).name for p in files}
        functions = set()
        for text in files.values():
            functions.update(re.findall(r"(?m)^(?!static\b)\w+[ \t*]+(\w+)\s*\(", text))
            functions.update(re.findall(r"(?m)^extern\s+[^;=]*?\b(\w+)\s*(?:\[.*?\])?;", text))
        for source in folder.rglob("*"):
            path = str(source.relative_to(self.root))
            if path in files or source.suffix.lower() not in (".c", ".h", ".s", ".inc"):
                continue
            content = self.read(path).decode()
            if includes.intersection(
                re.findall(r'(?m)^\s*#\s*include\s*["<](?:[^">]*/)?([^">/]+)[">]', content)
            ) or functions.intersection(re.findall(r"\b\w+\b", content)):
                raise ValueError(f"{path} still references this component.")

    def check_art_references(self, files):
        modules = re.compile(r"\b(?:" + "|".join(Path(p).stem for p in files) + r")\b")
        for name in workspace.SCRIPT_FOLDERS - {"plugins"}:
            folder = self.root / name
            if not os.path.lexists(folder):
                continue
            if not workspace.searchable(self.root, engines.HERMRETRO, str(folder)):
                raise ValueError(f"Cannot check references throughout {name}/.")
            for source in folder.rglob("*.py"):
                path = source.relative_to(self.root).as_posix()
                if path not in files and modules.search(self.read(path).decode()):
                    raise ValueError(f"{path} still references the art toolkit.")
