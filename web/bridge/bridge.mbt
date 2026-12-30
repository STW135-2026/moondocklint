///|
fn parse_ignored_csv(csv : String) -> Array[String] {
  let out : Array[String] = []
  let buf = StringBuilder()
  for c in csv {
    if c == ',' {
      let item = buf.to_string().trim().to_owned()
      if item != "" {
        out.push(item)
      }
      buf.reset()
    } else {
      buf.write_char(c)
    }
  }
  let last = buf.to_string().trim().to_owned()
  if last != "" {
    out.push(last)
  }
  out
}

///|
/// Lint a Dockerfile string and return the JSON report string (for JS/Browser usage).
#export_name("lint_json")
pub fn lint_json(source : String, filename : String) -> String {
  let name = if filename == "" { "Dockerfile" } else { filename }
  @lib.format_json(@lib.lint(source, source_name=name))
}

///|
/// Lint a Dockerfile string with interactive Playground options (ignore CSV, severity, strict pinning, target stage).
#export_name("lint_json_with_options")
pub fn lint_json_with_options(
  source : String,
  filename : String,
  ignored_csv : String,
  min_severity : String,
  strict_pinning : Bool,
  target_stage : String,
) -> String {
  let name = if filename == "" { "Dockerfile" } else { filename }
  let sev = match @ast.Severity::from_string(min_severity) {
    Some(s) => s
    None => @ast.Severity::Style
  }
  let config : @ast.LintConfig = {
    ignored_rules: parse_ignored_csv(ignored_csv),
    min_severity: sev,
    strict_pinning,
  }
  let target : String? = if target_stage == "" {
    None
  } else {
    Some(target_stage)
  }
  @lib.format_json(
    @lib.lint_with_config(source, config, source_name=name, target_stage=target),
  )
}

///|
/// Lint a Dockerfile string with full enterprise policy options
/// (ignore CSV, severity, strict pinning, target stage, `.dockerignore`, trusted registries, required labels).
#export_name("lint_json_with_policy")
pub fn lint_json_with_policy(
  source : String,
  filename : String,
  ignored_csv : String,
  min_severity : String,
  strict_pinning : Bool,
  target_stage : String,
  dockerignore_text : String,
  trusted_registries_csv : String,
  required_labels_csv : String,
) -> String {
  let name = if filename == "" { "Dockerfile" } else { filename }
  let sev = match @ast.Severity::from_string(min_severity) {
    Some(s) => s
    None => @ast.Severity::Style
  }
  let target : String? = if target_stage == "" {
    None
  } else {
    Some(target_stage)
  }
  let di : String? = if dockerignore_text == "" {
    None
  } else {
    Some(dockerignore_text)
  }
  let policy : @ast.LintPolicy = {
    config: {
      ignored_rules: parse_ignored_csv(ignored_csv),
      min_severity: sev,
      strict_pinning,
    },
    target_stage: target,
    fail_on: None,
    trusted_registries: parse_ignored_csv(trusted_registries_csv),
    required_labels: parse_ignored_csv(required_labels_csv),
    dockerignore: di,
  }
  @lib.format_json(@lib.lint_with_policy(source, policy, source_name=name))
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
/// Lint a Dockerfile string and return GitHub Actions workflow annotations.
#export_name("lint_github")
pub fn lint_github(source : String, filename : String) -> String {
  let name = if filename == "" { "Dockerfile" } else { filename }
  @lib.format_github(@lib.lint(source, source_name=name))
}

///|
/// Render the multi-stage build DAG as an SVG markup string.
#export_name("render_dag_svg")
pub fn render_dag_svg(source : String) -> String {
  @lib.render_dag_svg(@lib.analyze_graph(source))
}

///|
/// Render the multi-stage build DAG as an SVG markup string for a specific target stage alias/index.
#export_name("render_dag_svg_for_target")
pub fn render_dag_svg_for_target(
  source : String,
  target_stage : String,
) -> String {
  let target : String? = if target_stage == "" {
    None
  } else {
    Some(target_stage)
  }
  @lib.render_dag_svg(@lib.analyze_graph(source, target_stage=target))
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
/// Return the built-in 40-rule catalog as JSON.
#export_name("list_rules_json")
pub fn list_rules_json() -> String {
  @lib.format_rules_json()
}

///|
/// Return a built-in demo Dockerfile by preset key (`node`, `python`, `multistage`, `buildkit`, `good`).
#export_name("get_demo")
pub fn get_demo(name : String) -> String {
  let (_, src) = @lib.demo_dockerfile(name)
  src
}
