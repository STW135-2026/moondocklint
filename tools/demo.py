"""Build and run MoonDockLint offline MVP demo; no Docker daemon or third-party Python packages needed."""
import argparse
import json
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def binary(package="cmd/main"):
    bundled = {
        "cmd/main": "moondocklint",
        "examples/lint_api": "moondocklint-example",
    }
    if (ROOT / "BUILD.json").is_file():
        path = ROOT / "bin" / (bundled[package] + (".exe" if os.name == "nt" else ""))
        if not path.is_file():
            raise FileNotFoundError(
                f"Missing bundled program: {path}; extract the full archive again"
            )
        return str(path)
    # Moon's native release artifact uses .exe on Linux as well as Windows.
    name = Path(package).name + ".exe"
    path = ROOT / "_build" / "native" / "release" / "build" / package / name
    if not path.is_file():
        raise FileNotFoundError(f"{path}: run `moon build --target native --release` first")
    return str(path)


def run_cli(*args):
    return subprocess.run(
        [binary("cmd/main"), *map(str, args)],
        cwd=ROOT,
        text=True,
        encoding="utf-8",
        capture_output=True,
        timeout=15,
    )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--no-build", action="store_true")
    parser.add_argument(
        "--json",
        action="store_true",
        help="print the verified multistage CLI JSON instead of a summary",
    )
    args = parser.parse_args()
    if not args.no_build and not (ROOT / "BUILD.json").is_file():
        subprocess.run(
            ["moon", "build", "--target", "native", "--release", "--deny-warn"],
            cwd=ROOT,
            check=True,
            stdout=sys.stderr,
        )

    # 1. Clean multi-stage Go + Distroless Dockerfile must score 100 / Grade A with exit code 0
    good = run_cli("examples/good_go.Dockerfile", "--format", "json")
    if good.returncode != 0 or good.stderr:
        raise SystemExit(good.stderr or f"good_go check failed (exit {good.returncode})")
    good_data = json.loads(good.stdout)
    if (
        good_data["score"] != 100
        or good_data["grade"] != "A"
        or good_data["summary"]["total"] != 0
        or good_data["summary"]["stages"] != 2
    ):
        raise ValueError("Unexpected good_go.Dockerfile analysis result")

    # 2. Multi-stage Dockerfile with cache busting, unused stage, and COPY slash error
    multi = run_cli(
        "examples/bad_multistage.Dockerfile", "--format", "json", "--fail-on", "none"
    )
    if multi.returncode != 0 or multi.stderr:
        raise SystemExit(multi.stderr or "bad_multistage JSON check failed")
    multi_data = json.loads(multi.stdout)
    rule_ids = {d["rule_id"] for d in multi_data["diagnostics"]}
    for required in ("MDL010", "MDL014", "MDL019", "MDL026", "MDL030"):
        if required not in rule_ids:
            raise ValueError(f"Expected {required} in bad_multistage diagnostics")
    if multi_data["summary"]["unused_stages"] != 1 or multi_data["summary"]["fixable"] != 3:
        raise ValueError("Unexpected unused_stages or fixable count on bad_multistage")

    # 3. Safe auto-fix unified diff
    diff = run_cli("examples/bad_multistage.Dockerfile", "--diff")
    if diff.returncode != 0 or diff.stderr:
        raise SystemExit(diff.stderr or "autofix diff failed")
    for snippet in (
        "+RUN apk add --no-cache curl bash",
        "+COPY nginx.conf mime.types /etc/nginx/",
        '+CMD ["nginx", "-g", "daemon off;"]',
    ):
        if snippet not in diff.stdout:
            raise ValueError(f"Expected `{snippet}` in autofix diff")

    # 4. SARIF 2.1.0 report validation
    sarif = run_cli(
        "examples/bad_python.Dockerfile", "--format", "sarif", "--fail-on", "none"
    )
    if sarif.returncode != 0 or sarif.stderr:
        raise SystemExit(sarif.stderr or "SARIF check failed")
    sarif_data = json.loads(sarif.stdout)
    if (
        sarif_data["version"] != "2.1.0"
        or sarif_data["runs"][0]["tool"]["driver"]["name"] != "MoonDockLint"
        or len(sarif_data["runs"][0]["tool"]["driver"]["rules"]) != 32
    ):
        raise ValueError("Unexpected SARIF 2.1.0 payload")

    # 5. Executable MoonBit library consumer example
    example = subprocess.run(
        [binary("examples/lint_api")],
        cwd=ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        timeout=15,
    )
    if example.returncode != 0 or example.stderr:
        raise SystemExit(example.stderr or "API example binary failed")
    expected_api = (
        "API example: good_go=100/100 (Grade A), "
        "multistage=36->65/100 (unused_stages=1, fixes=3)"
    )
    if example.stdout.strip() != expected_api:
        raise ValueError(f"Unexpected API example output: {example.stdout.strip()}")

    if args.json:
        print(multi.stdout.strip())
    else:
        print("Offline MoonDockLint MVP verification:")
        print(
            f"  good_go.Dockerfile        : {good_data['score']}/100 "
            f"(Grade {good_data['grade']}, {good_data['summary']['stages']} stages, 0 issues)"
        )
        print(
            f"  bad_multistage.Dockerfile : {multi_data['score']}/100 "
            f"(Grade {multi_data['grade']}, {multi_data['summary']['total']} issues, "
            f"{multi_data['summary']['unused_stages']} unused stage, "
            f"{multi_data['summary']['fixable']} auto-fixable)"
        )
        print(
            f"  bad_python.Dockerfile     : SARIF {sarif_data['version']} "
            f"({len(sarif_data['runs'][0]['results'])} findings, 32 rules registered)"
        )
        print("  " + example.stdout.strip())
        print("PASS: good_go, multistage DAG, autofix diff, SARIF 2.1.0 and API example")


if __name__ == "__main__":
    try:
        main()
    except (OSError, subprocess.SubprocessError, ValueError, KeyError) as error:
        raise SystemExit(f"Demo failed: {error}") from None
