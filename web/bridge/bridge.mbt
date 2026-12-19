///|
/// Lint a Dockerfile string and return the JSON report string (for JS/Browser usage).
#export_name("lint_json")
pub fn lint_json(source : String, filename : String) -> String {
  let name = if filename == "" { "Dockerfile" } else { filename }
  @lib.format_json(@lib.lint(source, source_name=name))
}

///|
/// Lint a Dockerfile string and return SARIF 2.1.0 JSON.
#export_name("lint_sarif")
pub fn lint_sarif(source : String, filename : String) -> String {
  let name = if filename == "" { "Dockerfile" } else { filename }
  @lib.format_sarif(@lib.lint(source, source_name=name))
}

///|
/// Lint a Dockerfile string and return a Markdown report.
#export_name("lint_markdown")
pub fn lint_markdown(source : String, filename : String) -> String {
  let name = if filename == "" { "Dockerfile" } else { filename }
  @lib.format_markdown(@lib.lint(source, source_name=name))
}

///|
/// Render the multi-stage build DAG as an SVG markup string.
#export_name("render_dag_svg")
pub fn render_dag_svg(source : String) -> String {
  @lib.render_dag_svg(@lib.analyze_graph(source))
}

///|
/// Render the multi-stage build DAG as a Mermaid diagram string.
#export_name("render_dag_mermaid")
pub fn render_dag_mermaid(source : String) -> String {
  @lib.render_dag_mermaid(@lib.analyze_graph(source))
}

///|
/// Apply safe auto-fixes and return the updated Dockerfile source.
#export_name("autofix_source")
pub fn autofix_source(source : String) -> String {
  @lib.autofix(source).fixed_source
}

///|
/// Compute a unified diff showing safe auto-fixes for the input Dockerfile.
#export_name("autofix_diff")
pub fn autofix_diff(source : String, filename : String) -> String {
  let name = if filename == "" { "Dockerfile" } else { filename }
  let fix = @lib.autofix(source, source_name=name)
  @lib.format_unified_diff(source, fix.fixed_source, filename=name)
}

///|
/// Return the built-in 32-rule catalog as JSON.
#export_name("list_rules_json")
pub fn list_rules_json() -> String {
  @lib.format_rules_json()
}

///|
/// Return a built-in demo Dockerfile by preset key (`node`, `python`, `multistage`, `good`).
#export_name("get_demo")
pub fn get_demo(name : String) -> String {
  let (_, src) = @lib.demo_dockerfile(name)
  src
}
