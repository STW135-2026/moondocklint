"""Run an independent MoonBit consumer against the local distribution ZIP or Mooncakes registry."""
import argparse
import re
import subprocess
import tempfile
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--registry",
        action="store_true",
        help="install the published version from Mooncakes instead of the local ZIP",
    )
    args = parser.parse_args()
    manifest = (ROOT / "moon.mod").read_text(encoding="utf-8")
    module = re.search(r'^name = "([^"]+)"', manifest, re.M)[1]
    version = re.search(r'^version = "([^"]+)"', manifest, re.M)[1]
    with tempfile.TemporaryDirectory(prefix="moondocklint-consumer-") as temp:
        work = Path(temp)
        consumer = work / "consumer"
        consumer.mkdir()
        if not args.registry:
            subprocess.run(["moon", "package", "--frozen"], cwd=ROOT, check=True)
            archive = (
                ROOT
                / "_build/publish"
                / (module.replace("/", "-") + "-" + version + ".zip")
            )
            with zipfile.ZipFile(archive) as bundle:
                required = {"moon.mod", "moon.pkg", "LICENSE", "README.md"}
                if not required.issubset(bundle.namelist()):
                    raise ValueError(
                        "Source package is missing its manifest, README.md, or LICENSE"
                    )
                bundle.extractall(work / "library")
            (work / "moon.work").write_text(
                'members = ["./library", "./consumer"]\n', encoding="utf-8"
            )
        (consumer / "moon.mod").write_text(
            'name = "example/dockconsumer"\nversion = "0.1.0"\npreferred_target = "wasm"\n'
            f'import {{ "{module}@{version}" }}\n',
            encoding="utf-8",
        )
        (consumer / "moon.pkg").write_text(
            f'import {{ "{module}" @dock }}\n'
            'pkgtype(kind: "executable")\n',
            encoding="utf-8",
        )
        (consumer / "main.mbt").write_text(
            'fn main {\n'
            '  let (_, good) = @dock.demo_dockerfile("good")\n'
            '  let r1 = @dock.lint(good)\n'
            '  let (_, multi) = @dock.demo_dockerfile("multistage")\n'
            '  let r2 = @dock.lint(multi)\n'
            '  println("\\{r1.score}:\\{r2.graph.unused_stages.length()}")\n'
            '}\n',
            encoding="utf-8",
        )
        result = subprocess.run(
            ["moon", "run", "."],
            cwd=consumer,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            encoding="utf-8",
            check=True,
        )
        if result.stdout.strip() != "100:1":
            raise ValueError(
                "Expected consumer to print 100:1, got " + result.stdout.strip()
            )
        source = "Mooncakes" if args.registry else "local distribution ZIP"
        print(f"PASS: {module}@{version} from {source}: 100:1")


if __name__ == "__main__":
    main()
