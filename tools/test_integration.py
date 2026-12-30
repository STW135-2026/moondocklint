"""End-to-end CLI integration regressions against the compiled native release binary."""
import json
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

from demo import ROOT, binary, run_cli


class CliIntegrationTests(unittest.TestCase):
    def test_help_and_version_exit_zero_no_stderr(self):
        for flag, expected in (("--help", "MoonDockLint v0.3.0"), ("--version", "moondocklint 0.3.0")):
            res = run_cli(flag)
            self.assertEqual(res.returncode, 0, res.stderr)
            self.assertEqual(res.stderr, "")
            self.assertIn(expected, res.stdout)

    def test_invalid_option_exits_2_stderr_only(self):
        for args in (["--unknown-flag"], ["--format", "xml", "examples/good_go.Dockerfile"], ["--demo", "bad"]):
            res = run_cli(*args)
            self.assertEqual(res.returncode, 2, (args, res.stdout, res.stderr))
            self.assertEqual(res.stdout, "", "invalid arguments must not write to stdout")
            self.assertIn("error:", res.stderr)
            self.assertIn("Use --help", res.stderr)

    def test_missing_file_exits_1_stderr_only(self):
        res = run_cli("examples/does_not_exist.Dockerfile")
        self.assertEqual(res.returncode, 1)
        self.assertEqual(res.stdout, "")
        self.assertIn("error: failed to read", res.stderr)

    def test_good_go_passes_with_score_100_and_dag(self):
        res = run_cli("examples/good_go.Dockerfile", "--graph", "--no-color")
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(res.stderr, "")
        self.assertIn("No issues found!", res.stdout)
        self.assertIn("Health Score: 100/100 (Grade A)", res.stdout)
        self.assertIn("COPY --from=builder", res.stdout)

    def test_bad_multistage_default_fail_on_error_exits_1(self):
        res = run_cli("examples/bad_multistage.Dockerfile", "--no-color")
        self.assertEqual(res.returncode, 1)
        self.assertEqual(res.stderr, "")
        self.assertIn("MDL030", res.stdout)
        self.assertIn("MDL010", res.stdout)
        self.assertIn("MDL019", res.stdout)

    def test_bad_multistage_fail_on_none_json_schema(self):
        res = run_cli(
            "examples/bad_multistage.Dockerfile", "--format", "json", "--fail-on", "none"
        )
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(res.stderr, "")
        data = json.loads(res.stdout)
        self.assertEqual(data["summary"]["stages"], 4)
        self.assertEqual(data["summary"]["unused_stages"], 1)
        self.assertEqual(len(data["edges"]), 2)
        self.assertEqual(data["score"], 36)
        self.assertEqual(data["grade"], "F")

    def test_graph_mermaid_and_svg_modes(self):
        m = run_cli("examples/bad_multistage.Dockerfile", "--graph", "mermaid", "--fail-on", "none")
        self.assertEqual(m.returncode, 0, m.stderr)
        self.assertIn("flowchart LR", m.stdout)
        self.assertIn("unused", m.stdout)

        s = run_cli("examples/bad_multistage.Dockerfile", "--graph", "svg", "--fail-on", "none")
        self.assertEqual(s.returncode, 0, s.stderr)
        self.assertTrue(s.stdout.strip().startswith("<svg "))
        self.assertIn("UNUSED", s.stdout)
        self.assertIn("FINAL", s.stdout)

    def test_bad_python_sarif_and_markdown_reports(self):
        sarif = run_cli(
            "examples/bad_python.Dockerfile", "--format", "sarif", "--fail-on", "none"
        )
        self.assertEqual(sarif.returncode, 0, sarif.stderr)
        payload = json.loads(sarif.stdout)
        self.assertEqual(payload["version"], "2.1.0")
        self.assertEqual(len(payload["runs"][0]["tool"]["driver"]["rules"]), 40)
        self.assertGreaterEqual(len(payload["runs"][0]["results"]), 10)
        self.assertIn("helpUri", payload["runs"][0]["tool"]["driver"]["rules"][0])

        md = run_cli(
            "examples/bad_python.Dockerfile", "--format", "markdown", "--fail-on", "none"
        )
        self.assertEqual(md.returncode, 0, md.stderr)
        self.assertIn("## MoonDockLint Report:", md.stdout)
        self.assertIn("```mermaid", md.stdout)

    def test_autofix_and_diff_improve_score(self):
        diff = run_cli("examples/bad_node.Dockerfile", "--diff")
        self.assertEqual(diff.returncode, 0, diff.stderr)
        self.assertIn("+FROM node:latest", diff.stdout)
        self.assertIn("+COPY package.json /app/", diff.stdout)
        self.assertIn('+CMD ["node", "server.js"]', diff.stdout)

        fixed = run_cli("examples/bad_node.Dockerfile", "--fix")
        self.assertEqual(fixed.returncode, 0, fixed.stderr)
        self.assertIn("LABEL org.opencontainers.image.authors=", fixed.stdout)

    def test_write_flag_updates_temp_file_in_place(self):
        with tempfile.TemporaryDirectory(prefix="moondocklint-write-") as tmp:
            copy_path = Path(tmp) / "test.Dockerfile"
            shutil.copy2(ROOT / "examples/bad_multistage.Dockerfile", copy_path)
            res = run_cli(str(copy_path), "--write")
            self.assertEqual(res.returncode, 0, res.stderr)
            self.assertIn("Applied 3 safe auto-fix(es)", res.stdout)
            updated = copy_path.read_text(encoding="utf-8")
            self.assertIn("apk add --no-cache curl bash", updated)
            self.assertIn("COPY nginx.conf mime.types /etc/nginx/", updated)
            self.assertIn('CMD ["nginx", "-g", "daemon off;"]', updated)
            # Re-running --write must be idempotent (0 further fixes)
            res2 = run_cli(str(copy_path), "--write")
            self.assertEqual(res2.returncode, 0, res2.stderr)
            self.assertIn("Applied 0 safe auto-fix(es)", res2.stdout)

    def test_ignore_rules_and_hadolint_alias(self):
        res = run_cli(
            "examples/bad_node.Dockerfile",
            "--format",
            "json",
            "--ignore",
            "MDL002,DL3007,MDL004",
            "--fail-on",
            "none",
        )
        self.assertEqual(res.returncode, 0, res.stderr)
        ids = {d["rule_id"] for d in json.loads(res.stdout)["diagnostics"]}
        self.assertNotIn("MDL002", ids)
        self.assertNotIn("MDL008", ids)  # mapped from DL3007
        self.assertNotIn("MDL004", ids)

    def test_min_severity_and_fail_on_warning(self):
        res = run_cli(
            "examples/bad_python.Dockerfile",
            "--format",
            "json",
            "--min-severity",
            "error",
            "--fail-on",
            "none",
        )
        self.assertEqual(res.returncode, 0, res.stderr)
        diags = json.loads(res.stdout)["diagnostics"]
        self.assertTrue(len(diags) >= 2)
        self.assertTrue(all(d["severity"] == "error" for d in diags))

        # File with only a warning (no errors) should pass on --fail-on error, fail on --fail-on warning
        with tempfile.TemporaryDirectory(prefix="moondocklint-warn-") as tmp:
            p = Path(tmp) / "warn.Dockerfile"
            p.write_text(
                "FROM alpine:latest\nWORKDIR /app\nUSER 10001\nHEALTHCHECK NONE\nCMD [\"/bin/true\"]\n",
                encoding="utf-8",
            )
            r_err = run_cli(str(p), "--fail-on", "error", "--no-color")
            self.assertEqual(r_err.returncode, 0)
            r_warn = run_cli(str(p), "--fail-on", "warning", "--no-color")
            self.assertEqual(r_warn.returncode, 1)

    def test_builtin_demo_and_rules_table(self):
        rules = run_cli("--rules")
        self.assertEqual(rules.returncode, 0, rules.stderr)
        self.assertIn("40 rules", rules.stdout)
        self.assertIn("MDL001", rules.stdout)
        self.assertIn("MDL040", rules.stdout)

        demo_good = run_cli("--demo", "good", "--no-color")
        self.assertEqual(demo_good.returncode, 0, demo_good.stderr)
        self.assertIn("100/100 (Grade A)", demo_good.stdout)

        demo_bk = run_cli("--demo", "buildkit", "--format", "json", "--fail-on", "none")
        self.assertEqual(demo_bk.returncode, 0, demo_bk.stderr)
        bk_data = json.loads(demo_bk.stdout)
        self.assertEqual(bk_data["summary"]["stages"], 3)
        self.assertEqual(bk_data["summary"]["unused_stages"], 1)
        bk_ids = {d["rule_id"] for d in bk_data["diagnostics"]}
        for expected in ("MDL033", "MDL034", "MDL035", "MDL036"):
            self.assertIn(expected, bk_ids)

    def test_target_stage_flag_and_invalid_target_exits_2(self):
        dev = run_cli(
            "examples/bad_buildkit.Dockerfile",
            "--target",
            "dev",
            "--format",
            "json",
            "--fail-on",
            "none",
        )
        self.assertEqual(dev.returncode, 0, dev.stderr)
        data = json.loads(dev.stdout)
        self.assertEqual(data["summary"]["target_stage"], 1)
        self.assertEqual(data["summary"]["unused_stages"], 2)

        svg = run_cli(
            "examples/bad_buildkit.Dockerfile",
            "--target",
            "dev",
            "--graph",
            "svg",
            "--fail-on",
            "none",
        )
        self.assertEqual(svg.returncode, 0, svg.stderr)
        self.assertIn("TARGET", svg.stdout)
        self.assertIn("arrow-mount", svg.stdout)

        bad = run_cli("examples/bad_buildkit.Dockerfile", "--target", "does_not_exist")
        self.assertEqual(bad.returncode, 2)
        self.assertEqual(bad.stdout, "")
        self.assertIn("not found", bad.stderr)

    def test_github_annotations_and_output_file_flag(self):
        with tempfile.TemporaryDirectory(prefix="moondocklint-out-") as tmp:
            out_path = Path(tmp) / "annotations.txt"
            res = run_cli(
                "examples/bad_buildkit.Dockerfile",
                "--format",
                "github",
                "-o",
                str(out_path),
                "--fail-on",
                "none",
            )
            self.assertEqual(res.returncode, 0, res.stderr)
            self.assertEqual(res.stdout, "")
            content = out_path.read_text(encoding="utf-8")
            self.assertIn("::error file=examples/bad_buildkit.Dockerfile", content)
            self.assertIn("title=MDL034", content)
            self.assertIn("title=MDL035", content)

    def test_multi_file_cli_json_and_sarif_and_fail_on_info(self):
        res_json = run_cli(
            "examples/good_go.Dockerfile",
            "examples/bad_buildkit.Dockerfile",
            "--format",
            "json",
            "--fail-on",
            "none",
        )
        self.assertEqual(res_json.returncode, 0, res_json.stderr)
        arr = json.loads(res_json.stdout)
        self.assertEqual(len(arr), 2)
        self.assertEqual(arr[0]["score"], 100)
        self.assertLess(arr[1]["score"], 100)

        res_sarif = run_cli(
            "examples/good_go.Dockerfile",
            "examples/bad_buildkit.Dockerfile",
            "--format",
            "sarif",
            "--fail-on",
            "error",
        )
        self.assertEqual(res_sarif.returncode, 1)
        sarif_doc = json.loads(res_sarif.stdout)
        self.assertEqual(sarif_doc["version"], "2.1.0")
        self.assertGreaterEqual(len(sarif_doc["runs"][0]["results"]), 4)

        with tempfile.TemporaryDirectory(prefix="moondocklint-info-") as tmp:
            p = Path(tmp) / "info.Dockerfile"
            p.write_text(
                "FROM alpine:3.20\nWORKDIR /app\nUSER 10001\nCMD [\"/bin/true\"]\n",
                encoding="utf-8",
            )
            r_warn = run_cli(str(p), "--fail-on", "warning", "--no-color")
            self.assertEqual(r_warn.returncode, 0)
            r_info = run_cli(str(p), "--fail-on", "info", "--no-color")
            self.assertEqual(r_info.returncode, 1)

    def test_autofix_buildkit_apt_yes_and_recommends_idempotent(self):
        with tempfile.TemporaryDirectory(prefix="moondocklint-bkfix-") as tmp:
            copy_path = Path(tmp) / "bk.Dockerfile"
            shutil.copy2(ROOT / "examples/bad_buildkit.Dockerfile", copy_path)
            res = run_cli(str(copy_path), "--write")
            self.assertEqual(res.returncode, 0, res.stderr)
            updated = copy_path.read_text(encoding="utf-8")
            self.assertIn("apt-get install -y --no-install-recommends curl", updated)
            res2 = run_cli(str(copy_path), "--write")
            self.assertEqual(res2.returncode, 0, res2.stderr)
            self.assertIn("Applied 0 safe auto-fix(es)", res2.stdout)

    def test_web_esm_bundle_in_sync_and_exports_work(self):
        built_js = ROOT / "_build/js/release/build/web/bridge/bridge.js"
        web_mjs = ROOT / "web/moondocklint.mjs"
        self.assertTrue(built_js.is_file(), "run `moon build --target js --release` first")
        self.assertEqual(
            built_js.read_bytes(),
            web_mjs.read_bytes(),
            "web/moondocklint.mjs is out of sync with _build/js/release/build/web/bridge/bridge.js",
        )
        node = shutil.which("node")
        if node:
            script = (
                "import * as m from './web/moondocklint.mjs';"
                "const rules = JSON.parse(m.list_rules_json());"
                "if (rules.length !== 40) throw new Error('rules=' + rules.length);"
                "const r = JSON.parse(m.lint_json_with_options(m.get_demo('buildkit'), 'bk', '', 'style', false, 'dev'));"
                "if (r.summary.target_stage !== 1) throw new Error('target=' + r.summary.target_stage);"
                "const pol = JSON.parse(m.lint_json_with_policy(m.get_demo('good'), 'good', '', 'style', false, '', 'node_modules/', 'ghcr.io/only/', 'org.opencontainers.image.version'));"
                "const pids = new Set(pol.diagnostics.map(d => d.rule_id));"
                "if (!pids.has('MDL037') || !pids.has('MDL038') || !pids.has('MDL039')) throw new Error('policy=' + [...pids]);"
                "if (!m.render_dag_svg_for_target(m.get_demo('buildkit'), 'dev').includes('TARGET')) throw new Error('svg');"
                "if (!m.lint_github(m.get_demo('buildkit'), 'bk').includes('::error ')) throw new Error('gh');"
                "console.log('NODE_ESM_OK');"
            )
            res = subprocess.run(
                [node, "--input-type=module", "-e", script],
                cwd=ROOT,
                capture_output=True,
                text=True,
                encoding="utf-8",
                timeout=15,
            )
            self.assertEqual(res.returncode, 0, res.stderr)
            self.assertIn("NODE_ESM_OK", res.stdout)

    def test_stdin_pipeline_mode(self):
        good_src = (ROOT / "examples/good_go.Dockerfile").read_text(encoding="utf-8")
        res = subprocess.run(
            [binary("cmd/main"), "-", "--format", "json"],
            input=good_src,
            cwd=ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            timeout=15,
        )
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(res.stderr, "")
        data = json.loads(res.stdout)
        self.assertEqual(data["file"], "<stdin>")
        self.assertEqual(data["score"], 100)

    def test_policy_config_dockerignore_and_registry_label_flags(self):
        ok = run_cli(
            "examples/good_go.Dockerfile",
            "--config",
            "examples/policy.moondocklint.json",
            "--format",
            "json",
        )
        self.assertEqual(ok.returncode, 0, ok.stderr)
        self.assertEqual(json.loads(ok.stdout)["score"], 100)

        viol = run_cli(
            "examples/good_go.Dockerfile",
            "--dockerignore",
            "examples/sample.dockerignore",
            "--trusted-registry",
            "ghcr.io/internal/",
            "--require-label",
            "org.opencontainers.image.version",
            "--format",
            "json",
            "--fail-on",
            "none",
        )
        self.assertEqual(viol.returncode, 0, viol.stderr)
        ids = {d["rule_id"] for d in json.loads(viol.stdout)["diagnostics"]}
        for expected in ("MDL037", "MDL038", "MDL039"):
            self.assertIn(expected, ids)

        with tempfile.TemporaryDirectory(prefix="moondocklint-badcfg-") as tmp:
            bad_cfg = Path(tmp) / "bad.json"
            bad_cfg.write_text('{"unknown_key": 1}', encoding="utf-8")
            bad = run_cli("examples/good_go.Dockerfile", "--config", str(bad_cfg))
            self.assertEqual(bad.returncode, 2)
            self.assertEqual(bad.stdout, "")
            self.assertIn("invalid config", bad.stderr)

    def test_apt_mdl040_and_mdl013_combined_autofix(self):
        with tempfile.TemporaryDirectory(prefix="moondocklint-apt-") as tmp:
            p = Path(tmp) / "apt.Dockerfile"
            p.write_text(
                "FROM debian:12-slim\nWORKDIR /app\nRUN apt update && apt install curl=8.5.0-1\nUSER 10001\nHEALTHCHECK NONE\nCMD [\"/bin/true\"]\n",
                encoding="utf-8",
            )
            res = run_cli(str(p), "--write")
            self.assertEqual(res.returncode, 0, res.stderr)
            updated = p.read_text(encoding="utf-8")
            self.assertIn(
                "RUN apt-get update && apt-get install -y --no-install-recommends curl=8.5.0-1 && rm -rf /var/lib/apt/lists/*",
                updated,
            )
            check_after = run_cli(str(p), "--format", "json")
            self.assertEqual(check_after.returncode, 0, check_after.stderr)
            self.assertEqual(json.loads(check_after.stdout)["score"], 100)

    def test_api_example_binary_runs_cleanly(self):
        res = subprocess.run(
            [binary("examples/lint_api")],
            cwd=ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            timeout=15,
        )
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(res.stderr, "")
        self.assertIn("good_go=100/100 (Grade A)", res.stdout)
        self.assertIn("fixes=3", res.stdout)


if __name__ == "__main__":
    unittest.main(verbosity=2)
