"""Preserve a complete GLB and prepare verified 16 MiB web delivery chunks.

Run only after Blender has finished writing dist/assets/forbidden-city.glb:
    python scripts/prepare_model_assets.py

The complete, SHA-verified GLB is kept at output/forbidden-city.glb. The source
in dist is removed only after the copied GLB, all chunks and the manifest have
been re-read and verified. No wildcard deletion or external dependency is used.
"""
from __future__ import annotations

import hashlib
import json
import os
import re
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "dist" / "assets"
SOURCE = ASSETS / "forbidden-city.glb"
COMPLETE = ROOT / "output" / "forbidden-city.glb"
MANIFEST = ASSETS / "model-manifest.json"
CHUNK_BYTES = 16 * 1024 * 1024
VERSION = "detail-2"
CHUNK_NAME = re.compile(r"forbidden-city\.part[0-9]{2,}\.bin\Z")


def file_hash(path: Path) -> tuple[int, str]:
    digest = hashlib.sha256()
    size = 0
    with path.open("rb") as stream:
        for data in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(data)
            size += len(data)
    return size, digest.hexdigest()


def atomic_bytes(path: Path, data: bytes) -> None:
    temporary = path.with_name(path.name + ".tmp")
    try:
        with temporary.open("wb") as stream:
            stream.write(data)
            stream.flush()
            os.fsync(stream.fileno())
        if file_hash(temporary) != (len(data), hashlib.sha256(data).hexdigest()):
            raise RuntimeError(f"Temporary file verification failed: {temporary}")
        os.replace(temporary, path)
    finally:
        if temporary.is_file():
            temporary.unlink()


def verify_prepared_assets() -> dict:
    """Verify complete GLB and ordered web chunks against the saved manifest."""
    with MANIFEST.open(encoding="utf-8") as stream:
        manifest = json.load(stream)
    if manifest.get("version") != VERSION or not manifest.get("chunks"):
        raise RuntimeError("Unexpected model manifest version or empty chunk list.")
    expected = (manifest.get("byteLength"), manifest.get("sha256"))
    if file_hash(COMPLETE) != expected:
        raise RuntimeError("Complete GLB does not match the model manifest.")
    combined = hashlib.sha256()
    total = 0
    seen = set()
    for index, chunk in enumerate(manifest["chunks"], 1):
        name = chunk.get("url", "")
        expected_name = f"forbidden-city.part{index:02d}.bin"
        if not CHUNK_NAME.fullmatch(name) or name != expected_name or name in seen:
            raise RuntimeError(f"Unsafe, duplicate or unordered chunk URL: {name!r}")
        seen.add(name)
        path = ASSETS / name
        if path.resolve().parent != ASSETS.resolve():
            raise RuntimeError(f"Chunk path escapes the model assets directory: {name}")
        size, digest = file_hash(path)
        if not 0 < size <= CHUNK_BYTES or (size, digest) != (chunk.get("bytes"), chunk.get("sha256")):
            raise RuntimeError(f"Chunk SHA/size verification failed: {name}")
        if index < len(manifest["chunks"]) and size != CHUNK_BYTES:
            raise RuntimeError(f"Non-final model chunk has an unexpected size: {name}")
        with path.open("rb") as stream:
            for data in iter(lambda: stream.read(1024 * 1024), b""):
                combined.update(data)
                total += len(data)
    if (total, combined.hexdigest()) != expected:
        raise RuntimeError("Concatenated web chunks do not match the complete GLB.")
    return manifest


def main() -> None:
    if not SOURCE.is_file():
        if COMPLETE.is_file() and MANIFEST.is_file():
            manifest = verify_prepared_assets()
            print(json.dumps({"status": "already_prepared", **manifest}, ensure_ascii=False))
            return
        raise SystemExit(f"Final Blender GLB is missing: {SOURCE}")
    if SOURCE.resolve().parent != ASSETS.resolve():
        raise SystemExit("The source GLB must be a regular asset inside dist/assets.")
    source_stat = SOURCE.stat()
    source_snapshot = (source_stat.st_size, source_stat.st_mtime_ns)
    if source_snapshot[0] == 0:
        raise SystemExit("The Blender GLB is empty; finish model export first.")
    COMPLETE.parent.mkdir(parents=True, exist_ok=True)
    temporary = COMPLETE.with_name(COMPLETE.name + ".tmp")
    source_digest = hashlib.sha256()
    try:
        with SOURCE.open("rb") as source, temporary.open("wb") as destination:
            for data in iter(lambda: source.read(1024 * 1024), b""):
                source_digest.update(data)
                destination.write(data)
            destination.flush()
            os.fsync(destination.fileno())
        expected = (source_snapshot[0], source_digest.hexdigest())
        if file_hash(temporary) != expected:
            raise RuntimeError("Copied GLB SHA verification failed.")
        latest_stat = SOURCE.stat()
        if (latest_stat.st_size, latest_stat.st_mtime_ns) != source_snapshot:
            raise RuntimeError("The Blender GLB changed while copying; retry after export finishes.")
        os.replace(temporary, COMPLETE)
    finally:
        if temporary.is_file():
            temporary.unlink()
    chunks = []
    with COMPLETE.open("rb") as stream:
        for index, data in enumerate(iter(lambda: stream.read(CHUNK_BYTES), b""), 1):
            name = f"forbidden-city.part{index:02d}.bin"
            atomic_bytes(ASSETS / name, data)
            chunks.append({"url": name, "bytes": len(data),
                           "sha256": hashlib.sha256(data).hexdigest()})
    manifest = {"version": VERSION, "byteLength": expected[0],
                "sha256": expected[1], "chunks": chunks}
    manifest_bytes = json.dumps(manifest, ensure_ascii=False, indent=2).encode("utf-8")
    atomic_bytes(MANIFEST, manifest_bytes)
    if MANIFEST.read_bytes() != manifest_bytes:
        raise RuntimeError("Saved model manifest differs from its prepared content.")
    verify_prepared_assets()
    if file_hash(SOURCE) != expected:
        raise RuntimeError("The source GLB changed after preparation; it has been preserved.")
    # Exact, checked path only. The complete copy and all SHA checks succeeded.
    SOURCE.unlink()
    print(json.dumps({"status": "prepared", "complete": str(COMPLETE),
                      "source_removed": True, **manifest}, ensure_ascii=False))


if __name__ == "__main__":
    main()
