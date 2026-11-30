"""Package the completed viewer, editable Blender scene and source textures.

Run only after final model QA and browser validation:
    python scripts/package_delivery.py

Uses only Python's standard library. Writes ../三维故宫-完整工程.zip.
The archive is replaced only after every member passes zipfile's CRC check.
"""
from __future__ import annotations

import json
import os
import re
import struct
import zipfile
from pathlib import Path
from prepare_model_assets import verify_prepared_assets


ROOT = Path(__file__).resolve().parent.parent
DESTINATION = ROOT.parent / "三维故宫-完整工程.zip"
TOP_LEVEL = "forbidden-city"
SOURCE_DIRECTORIES = ("dist", "src", "scripts")
ROOT_FILES = (
    "package.json", "package-lock.json", "README.md", "VALIDATION.md",
    "product-facts.md", "启动查看.cmd", "启动查看.ps1", ".gitignore",
)
REQUIRED_FILES = (
    "dist/index.html", "dist/app.js", "dist/assets/model-manifest.json",
    "output/forbidden-city.glb", "output/forbidden-city.blend", "output/model-statistics.json",
    "output/upstream-qa.json", "output/detail-qa.json", "output/pbr-textures/texture-manifest.json",
    "README.md", "VALIDATION.md", "启动查看.cmd", "启动查看.ps1",
)
EXCLUDED_PARTS = {
    ".git", "node_modules", "__pycache__", "v1", ".sites",
    ".pytest_cache", "tests", "test", "checks", "check", "tmp", "temp",
}
EXCLUDED_SUFFIXES = {".pyc", ".pyo", ".log", ".tmp", ".blend1", ".blend2"}
IMAGE_SUFFIXES = {".png", ".jpg", ".jpeg", ".webp"}


def excluded(path: Path) -> bool:
    relative = path.relative_to(ROOT)
    parts = [part.lower() for part in relative.parts]
    if any(part in EXCLUDED_PARTS for part in parts):
        return True
    if path.suffix.lower() in EXCLUDED_SUFFIXES:
        return True
    # Keep checks and scratch scripts out of the editable delivery.
    name = path.name.lower()
    if name.startswith(("test_", "check_")) or name.endswith((".test.js", ".spec.js")):
        return True
    return bool(re.search(r"(^|[-_.])v1($|[-_.])", name))


def select_files() -> list[Path]:
    selected = set()
    for name in SOURCE_DIRECTORIES:
        selected.update(path for path in (ROOT / name).rglob("*") if path.is_file())
    selected.update(ROOT / name for name in ROOT_FILES if (ROOT / name).is_file())
    selected.update((ROOT / "output" / "forbidden-city.glb",
                     ROOT / "output" / "forbidden-city.blend",
                     ROOT / "output" / "model-statistics.json"))
    # Final QA and representative screenshots live in output's root. The old
    # version and compression/check tooling below output are intentionally absent.
    for path in (ROOT / "output").glob("*"):
        if not path.is_file():
            continue
        name = path.name.lower()
        if path.suffix.lower() == ".json" and any(
                token in name for token in ("qa", "validation", "statistics")):
            selected.add(path)
        elif path.suffix.lower() in IMAGE_SUFFIXES and (
                name.startswith(("viewer-v2-", "detail-")) or name == "pbr-review.png"):
            selected.add(path)
    selected.update(path for path in (ROOT / "output" / "pbr-textures").rglob("*")
                    if path.is_file())
    return sorted((path for path in selected if not excluded(path)),
                  key=lambda path: path.relative_to(ROOT).as_posix())


def validate_inputs() -> dict:
    missing = [name for name in REQUIRED_FILES
               if not (ROOT / name).is_file() or (ROOT / name).stat().st_size == 0]
    if missing:
        raise SystemExit("Delivery inputs missing or empty: " + ", ".join(missing))
    with (ROOT / "output/model-statistics.json").open(encoding="utf-8") as stream:
        statistics = json.load(stream)
    if statistics.get("pass") is not True:
        raise SystemExit("Final packaging blocked: model-statistics.json requires pass=true.")
    for report_name in ("upstream-qa.json", "detail-qa.json"):
        with (ROOT / "output" / report_name).open(encoding="utf-8") as stream:
            report = json.load(stream)
        if report.get("pass") is not True:
            raise SystemExit(f"Final packaging blocked: {report_name} requires pass=true.")
    verify_prepared_assets()
    model_path = ROOT / "output/forbidden-city.glb"
    if statistics.get("glb_bytes") != model_path.stat().st_size:
        raise SystemExit("GLB size differs from model-statistics.json; finish export/QA first.")
    with model_path.open("rb") as stream:
        magic, version, size = struct.unpack("<III", stream.read(12))
        if magic != 0x46546C67 or version != 2 or size != model_path.stat().st_size:
            raise SystemExit("GLB header is invalid or the export is incomplete.")
        json_size, json_type = struct.unpack("<II", stream.read(8))
        if json_type != 0x4E4F534A:
            raise SystemExit("GLB has no leading JSON chunk.")
        model = json.loads(stream.read(json_size).decode("utf-8"))
    triangles = sum(model["accessors"][primitive["indices"]]["count"] // 3
                    for mesh in model.get("meshes", [])
                    for primitive in mesh.get("primitives", [])
                    if primitive.get("mode", 4) == 4)
    if statistics.get("glb_triangles") != triangles:
        raise SystemExit("GLB triangle count differs from model-statistics.json.")
    return statistics


def main() -> None:
    statistics = validate_inputs()
    paths = select_files()
    snapshots = {path: (path.stat().st_size, path.stat().st_mtime_ns) for path in paths}
    temporary = DESTINATION.with_suffix(".zip.tmp")
    manifest = {
        "project": "紫禁城 · 三维故宫",
        "model_statistics": statistics,
        "files": [{"path": path.relative_to(ROOT).as_posix(),
                   "bytes": snapshots[path][0]} for path in paths],
        "note": "Presentation reconstruction; local dimensions and details are approximate.",
    }
    try:
        with zipfile.ZipFile(temporary, "w", compression=zipfile.ZIP_DEFLATED,
                             compresslevel=6, allowZip64=True) as archive:
            for path in paths:
                archive.write(path, f"{TOP_LEVEL}/{path.relative_to(ROOT).as_posix()}")
            archive.writestr(f"{TOP_LEVEL}/DELIVERY-MANIFEST.json",
                             json.dumps(manifest, ensure_ascii=False, indent=2))
        for path, snapshot in snapshots.items():
            if (path.stat().st_size, path.stat().st_mtime_ns) != snapshot:
                raise RuntimeError(f"A source changed during packaging: {path}")
        with zipfile.ZipFile(temporary) as archive:
            failed_member = archive.testzip()
            if failed_member:
                raise RuntimeError(f"Archive CRC verification failed: {failed_member}")
        os.replace(temporary, DESTINATION)
    except BaseException:
        if temporary.is_file():
            temporary.unlink()
        raise
    print(json.dumps({"archive": str(DESTINATION), "bytes": DESTINATION.stat().st_size,
                      "files": len(paths) + 1, "crc_check": "passed"},
                     ensure_ascii=False))


if __name__ == "__main__":
    main()
