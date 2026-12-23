///|
test "reporters produce valid terminal, json, sarif, markdown, and diff outputs" {
  let src =
    #|from node:latest
    #|MAINTAINER Dev <dev@example.com>
    #|WORKDIR /app
    #|COPY . .
    #|RUN npm install
    #|CMD node server.js
  let df = @parser.parse(src, source_name="examples/sample.Dockerfile")
  let g = @graph.analyze(df)
  let diags = @rules.check(df, g, @ast.LintConfig::default())
  let (score, grade) = @rules.compute_score(diags)
  let res : @ast.LintResult = {
    dockerfile: df,
    graph: g,
    diagnostics: diags,
    score,
    grade,
  }

  let term = @report.format_terminal(res, use_color=false, show_graph=true)
  assert_true(term.contains("MoonDockLint Report"))
  assert_true(term.contains("MDL010"))
  assert_true(term.contains("Health Score:"))
  assert_true(term.contains("Multi-Stage Build Graph"))

  let json = @report.format_json(res)
  assert_true(json.contains("\"rule_id\": \"MDL010\""))
  assert_true(json.contains("\"score\":"))

  let sarif = @report.format_sarif(res)
  assert_true(sarif.contains("\"version\": \"2.1.0\""))
  assert_true(sarif.contains("\"name\": \"MoonDockLint\""))
  assert_true(sarif.contains("\"ruleId\": \"MDL010\""))

  let md = @report.format_markdown(res)
  assert_true(md.contains("## MoonDockLint Report"))
  assert_true(md.contains("```mermaid"))

  let fixed = @rules.autofix(df)
  let diff = @report.format_unified_diff(src, fixed.fixed_source)
  assert_true(diff.contains("--- a/Dockerfile"))
  assert_true(diff.contains("+FROM node:latest"))
  assert_true(diff.contains("+CMD [\"node\", \"server.js\"]"))

  // SARIF includes helpUri and properties metadata
  assert_true(sarif.contains("\"helpUri\""))
  assert_true(sarif.contains("\"tags\""))

  // GitHub Actions annotations format
  let gh = @report.format_github_annotations(res)
  assert_true(gh.contains("::warning file=examples/sample.Dockerfile"))
  assert_true(gh.contains("title=MDL010"))

  // Multi-file SARIF combines results cleanly
  let multi_sarif = @report.format_sarif_multi([res, res])
  assert_true(multi_sarif.contains("\"version\": \"2.1.0\""))
  assert_true(multi_sarif.contains("\"version\": \"0.2.0\""))
}
