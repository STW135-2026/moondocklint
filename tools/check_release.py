"""Unpack the built distribution outside the checkout and test with empty PATH and no MOON_HOME."""
import hashlib
import json
import os
import subprocess
import sys
import tarfile
import tempfile
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def check(archive):
    expected = (
        archive.with_name(archive.name + ".sha256")
        .read_text(encoding="ascii")
        .split()[0]
    )
    if hashlib.sha256(archive.read_bytes()).hexdigest() != expected:
        raise ValueError("Archive checksum mismatch: " + archive.name)

    with tempfile.TemporaryDirectory(prefix="MoonDockLint unpacked test ") as temporary:
        destination = Path(temporary).resolve()
        if archive.suffix == ".zip":
            with zipfile.ZipFile(archive) as packed:
                for member in packed.namelist():
                    if not (destination / member).resolve().is_relative_to(destination):
                        raise ValueError("Unsafe archive path: " + member)
                packed.extractall(destination)
        else:
            with tarfile.open(archive) as packed:
                packed.extractall(destination, filter="data")

        roots = list(destination.iterdir())
        if len(roots) != 1 or not roots[0].is_dir():
            raise ValueError("Expected one top-level distribution directory")
        bundle = roots[0]

        manifest = json.loads((bundle / "BUILD.json").read_text(encoding="utf-8"))
        actual_files = {
            p.relative_to(bundle).as_posix() for p in bundle.rglob("*") if p.is_file()
        }
        if actual_files != set(manifest["files_sha256"]) | {"BUILD.json"}:
            raise ValueError("Unexpected or missing distribution files")
        for rel, sha in manifest["files_sha256"].items():
            if hashlib.sha256((bundle / rel).read_bytes()).hexdigest() != sha:
                raise ValueError("Bundled file checksum mismatch: " + rel)

        environment = dict(os.environ, PATH="", PYTHONUTF8="1", PYTHONPATH="")
        environment.pop("MOON_HOME", None)
        executable = bundle / "bin" / ("moondocklint.exe" if os.name == "nt" else "moondocklint")

        def run(arguments, code=0):
            result = subprocess.run(
                arguments,
                cwd=bundle,
                env=environment,
                capture_output=True,
                text=True,
                encoding="utf-8",
                timeout=20,
            )
            if result.returncode != code:
                raise ValueError(
                    f"Unexpected exit {result.returncode}: {result.stdout}\n{result.stderr}"
                )
            return result

        # 1. Standalone --help
        help_res = run([str(executable), "--help"])
        if "MoonDockLint v0.1.0" not in help_res.stdout or help_res.stderr:
            raise ValueError("Standalone --help is missing or wrote to stderr")

        # 2. Invalid arguments exit 2, stderr only
        invalid = run([str(executable), "--invalid-option"], code=2)
        if invalid.stdout or "error:" not in invalid.stderr:
            raise ValueError("Invalid arguments must exit 2 with stderr only")

        # 3. Missing file exits 1, stderr only
        missing_file = run([str(executable), "nonexistent.Dockerfile"], code=1)
        if missing_file.stdout or "error: failed to read" not in missing_file.stderr:
            raise ValueError("Missing file must exit 1 with stderr only")

        # 4. Packaged offline demo (summary + JSON)
        demo = run([sys.executable, str(bundle / "tools/demo.py")])
        if (
            "PASS: good_go, multistage DAG, autofix diff, SARIF 2.1.0 and API example"
            not in demo.stdout
            or demo.stderr
        ):
            raise ValueError("Packaged demo did not pass cleanly")

        payload = run([sys.executable, str(bundle / "tools/demo.py"), "--json"])
        parsed = json.loads(payload.stdout)
        if parsed["score"] != 36 or parsed["summary"]["unused_stages"] != 1 or payload.stderr:
            raise ValueError("Packaged JSON demo returned unexpected data")

        # 5. Partial extraction must fail cleanly without falling back to a dev build
        executable.unlink()
        missing = run([sys.executable, str(bundle / "tools/demo.py")], code=1)
        if (
            missing.stdout
            or "Missing bundled program" not in missing.stderr
            or "Traceback" in missing.stderr
        ):
            raise ValueError("Missing program failure message is unclear")

        report = (
            f"Archive: {archive.name}\n"
            f"Source: {manifest['source_commit']}\n"
            + demo.stdout
            + "PASS: file hashes, clean PATH, help, exit codes, JSON and missing-program error\n"
        )
        archive.with_name(archive.name + ".verification.txt").write_text(
            report, encoding="utf-8"
        )
        print(report, end="")


if __name__ == "__main__":
    archives = (
        [Path(arg).resolve() for arg in sys.argv[1:]]
        if len(sys.argv) > 1
        else sorted(
            list((ROOT / "dist").glob("*.zip")) + list((ROOT / "dist").glob("*.tar.gz"))
        )
    )
    if not archives:
        raise SystemExit("No release archives found; run tools/package_release.py first")
    for archive in archives:
        check(archive)
