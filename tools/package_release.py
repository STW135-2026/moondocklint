"""Build an allowlisted native + web playground distribution; does not publish or modify Git history."""
import argparse
import hashlib
import json
import os
import platform
import re
import shutil
import subprocess
import tarfile
import tempfile
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def try_git(*args):
    try:
        return subprocess.check_output(
            ["git", *args], cwd=ROOT, text=True, encoding="utf-8", stderr=subprocess.DEVNULL
        ).strip()
    except (OSError, subprocess.SubprocessError):
        return None


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def resolve_moon_home():
    env_home = os.environ.get("MOON_HOME")
    if env_home and Path(env_home).is_dir():
        return Path(env_home)
    default_home = Path.home() / ".moon"
    if default_home.is_dir():
        return default_home
    raise SystemExit("Could not locate MOON_HOME (set MOON_HOME or install MoonBit in ~/.moon)")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--require-clean", action="store_true")
    args = parser.parse_args()
    machine = platform.machine().lower()
    if machine not in ("x86_64", "amd64") or platform.system() not in ("Windows", "Linux"):
        raise SystemExit("Release builds currently support only Windows/Linux x86_64")

    git_status = try_git("status", "--porcelain")
    dirty = True if git_status is None else bool(git_status)
    if args.require_clean and dirty:
        raise SystemExit("Release builds with --require-clean require a clean Git checkout")
    source_commit = try_git("rev-parse", "HEAD") or "local-uncommitted"

    moon_home = resolve_moon_home()
    version = re.search(r'^version = "([0-9.]+)"', (ROOT / "moon.mod").read_text(encoding="utf-8"), re.M)[1]
    label = ("windows" if os.name == "nt" else "linux") + "-x86_64"
    name = f"moondocklint-{version}-{label}"

    subprocess.run(
        ["moon", "build", "--target", "native", "--release", "--deny-warn"],
        cwd=ROOT,
        check=True,
    )
    subprocess.run(
        ["moon", "build", "--target", "js", "--release"],
        cwd=ROOT,
        check=True,
    )
    js_built = ROOT / "_build/js/release/build/web/bridge/bridge.js"

    toolchain = subprocess.check_output(
        ["moon", "version", "--all"], text=True, encoding="utf-8"
    ).strip()
    output = ROOT / "dist"
    output.mkdir(exist_ok=True)

    with tempfile.TemporaryDirectory(prefix="moondocklint-package-") as temporary:
        bundle = Path(temporary) / name

        def copy(source, destination):
            target = bundle / destination
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(source, target)

        for package, executable in [
            ("cmd/main", "moondocklint"),
            ("examples/lint_api", "moondocklint-example"),
        ]:
            source = ROOT / "_build/native/release/build" / package / (Path(package).name + ".exe")
            target = "bin/" + executable + (".exe" if os.name == "nt" else "")
            copy(source, target)
            (bundle / target).chmod(0o755)

        files = [
            "LICENSE",
            "tools/demo.py",
            "examples/good_go.Dockerfile",
            "examples/bad_node.Dockerfile",
            "examples/bad_python.Dockerfile",
            "examples/bad_multistage.Dockerfile",
            "examples/bad_buildkit.Dockerfile",
            "examples/policy.moondocklint.json",
            "examples/sample.dockerignore",
            "web/index.html",
            "licenses/simdutf-LICENSE-MIT",
        ]
        for relative in files:
            copy(ROOT / relative, relative)
        copy(js_built, "web/moondocklint.mjs")
        copy(ROOT / "docs/BINARY.zh-CN.md", "README.md")

        # Preserve MoonBit runtime and moonbitlang/x licenses
        x_license = ROOT / ".mooncakes/moonbitlang/x/LICENSE"
        if x_license.is_file():
            copy(x_license, "licenses/x-LICENSE")
        core_license = moon_home / "lib/core/LICENSE"
        if core_license.is_file():
            copy(core_license, "licenses/core-LICENSE")
        core_notice = moon_home / "lib/core/NOTICE"
        if core_notice.is_file():
            copy(core_notice, "licenses/core-NOTICE")
        backtrace_h = moon_home / "include/backtrace.h"
        if backtrace_h.is_file():
            backtrace = backtrace_h.read_text(encoding="utf-8")
            (bundle / "licenses/backtrace-LICENSE").write_text(
                backtrace.split("*/", 1)[0] + "*/\n", encoding="utf-8"
            )

        (bundle / "NOTICE.txt").write_text(
            "MoonDockLint: https://github.com/STW135-2026/moondocklint (Apache-2.0; see LICENSE).\n"
            "Includes MoonBit core/runtime and moonbitlang/x by International Digital Economy Academy.\n"
            "Core/runtime: https://github.com/moonbitlang/core (Apache-2.0; licenses/core-LICENSE and core-NOTICE).\n"
            "moonbitlang/x: https://github.com/moonbitlang/x (Apache-2.0; licenses/x-LICENSE).\n"
            "Native runtime dependencies: simdutf (MIT; licenses/simdutf-LICENSE-MIT), "
            "libbacktrace (BSD; licenses/backtrace-LICENSE).\n",
            encoding="utf-8",
        )

        manifest = {
            "version": version,
            "source_commit": source_commit,
            "dirty": dirty,
            "platform": label,
            "build_system": platform.platform(),
            "toolchain": toolchain,
            "files_sha256": {
                file.relative_to(bundle).as_posix(): digest(file)
                for file in sorted(bundle.rglob("*"))
                if file.is_file()
            },
        }
        (bundle / "BUILD.json").write_text(
            json.dumps(manifest, indent=2) + "\n", encoding="utf-8"
        )

        if os.name == "nt":
            archive = output / (name + ".zip")
            with zipfile.ZipFile(archive, "w", zipfile.ZIP_DEFLATED) as packed:
                for file in sorted(bundle.rglob("*")):
                    if file.is_file():
                        packed.write(file, file.relative_to(bundle.parent))
        else:
            archive = output / (name + ".tar.gz")
            with tarfile.open(archive, "w:gz") as packed:
                packed.add(bundle, arcname=name)

    archive.with_name(archive.name + ".sha256").write_text(
        digest(archive) + "  " + archive.name + "\n", encoding="ascii"
    )
    print(archive)


if __name__ == "__main__":
    main()
