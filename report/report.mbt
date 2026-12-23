///|
/// Escape a string for safe JSON emission.
pub fn escape_json(s : String) -> String {
  let buf = StringBuilder()
  for c in s {
    match c {
      '"' => buf.write_string("\\\"")
      '\\' => buf.write_string("\\\\")
      '\n' => buf.write_string("\\n")
      '\r' => buf.write_string("\\r")
      '\t' => buf.write_string("\\t")
      _ =>
        if c.to_int() < 0x20 {
          buf.write_string(" ")
        } else {
          buf.write_char(c)
        }
    }
  }
  buf.to_string()
}

///|
/// Count diagnostics by severity plus total auto-fixable count.
pub fn count_summary(
  diags : Array[@ast.Diagnostic],
) -> (Int32, Int32, Int32, Int32, Int32) {
  let mut errors = 0
  let mut warnings = 0
  let mut infos = 0
  let mut styles = 0
  let mut fixable = 0
  for d in diags {
    match d.severity {
      @ast.Severity::Error => errors = errors + 1
      @ast.Severity::Warning => warnings = warnings + 1
      @ast.Severity::Info => infos = infos + 1
      @ast.Severity::Style => styles = styles + 1
    }
    if d.fixable {
      fixable = fixable + 1
    }
  }
  (errors, warnings, infos, styles, fixable)
}

///|
fn ansi(code : String, text : String, enabled : Bool) -> String {
  if enabled {
    "\u001b[\{code}m\{text}\u001b[0m"
  } else {
    text
  }
}

///|
fn severity_badge(sev : @ast.Severity, color : Bool) -> String {
  match sev {
    @ast.Severity::Error => ansi("1;31", "ERROR", color)
    @ast.Severity::Warning => ansi("1;33", "WARN ", color)
    @ast.Severity::Info => ansi("1;36", "INFO ", color)
    @ast.Severity::Style => ansi("1;35", "STYLE", color)
  }
}

///|
fn grade_colored(grade : String, color : Bool) -> String {
  match grade {
    "A" => ansi("1;32", grade, color)
    "B" => ansi("1;36", grade, color)
    "C" => ansi("1;33", grade, color)
    _ => ansi("1;31", grade, color)
  }
}

///|
/// Format a lint result as a human-friendly terminal report with source previews.
pub fn format_terminal(
  result : @ast.LintResult,
  use_color~ : Bool = true,
  show_graph~ : Bool = false,
) -> String {
  let buf = StringBuilder()
  let file = result.dockerfile.source_name
  let header = "MoonDockLint Report — \{file}"
  buf.write_string(ansi("1;37", header, use_color))
  buf.write_char('\n')
  buf.write_string(
    ansi(
      "90", "============================================================", use_color,
    ),
  )
  buf.write_char('\n')

  if result.diagnostics.is_empty() {
    buf.write_string(
      ansi("1;32", "No issues found! This Dockerfile looks clean.", use_color),
    )
    buf.write_char('\n')
  } else {
    for d in result.diagnostics {
      let badge = severity_badge(d.severity, use_color)
      let rule_str = ansi("1;34", d.rule_id, use_color)
      let loc = if d.span.start_line == d.span.end_line {
        "L\{d.span.start_line}"
      } else {
        "L\{d.span.start_line}-L\{d.span.end_line}"
      }
      let fix_tag = if d.fixable {
        ansi("32", " [auto-fixable]", use_color)
      } else {
        ""
      }
      buf.write_string(
        "\{badge} [\{rule_str}] (\{d.category.label()}) \{file}:\{loc}\{fix_tag}\n",
      )
      buf.write_string("  \{d.message}\n")
      let idx = d.span.start_line - 1
      if idx >= 0 && idx < result.dockerfile.lines.length() {
        let preview = @parser.trim_ws(result.dockerfile.lines[idx])
        buf.write_string(ansi("90", "   | \{d.span.start_line} | ", use_color))
        buf.write_string(preview)
        buf.write_char('\n')
      }
      buf.write_string(ansi("36", "  hint: ", use_color))
      buf.write_string(d.suggestion)
      buf.write_string("\n\n")
    }
  }

  if show_graph {
    buf.write_string(
      ansi(
        "90", "------------------------------------------------------------", use_color,
      ),
    )
    buf.write_char('\n')
    buf.write_string(@graph.render_ascii(result.graph))
  }

  let (errors, warnings, infos, styles, fixable) = count_summary(
    result.diagnostics,
  )
  buf.write_string(
    ansi(
      "90", "------------------------------------------------------------", use_color,
    ),
  )
  buf.write_char('\n')
  let grade_str = grade_colored(result.grade, use_color)
  buf.write_string(
    "Health Score: \{result.score}/100 (Grade \{grade_str}) | Stages: \{result.graph.stages.length()} | Issues: \{errors} error(s), \{warnings} warning(s), \{infos} info, \{styles} style",
  )
  if fixable > 0 {
    buf.write_string(
      " | \{fixable} auto-fixable (run with `--fix` or `--diff`)",
    )
  }
  buf.write_char('\n')
  buf.to_string()
}

///|
/// Format a lint result as structured JSON.
pub fn format_json(result : @ast.LintResult) -> String {
  let (errors, warnings, infos, styles, fixable) = count_summary(
    result.diagnostics,
  )
  let buf = StringBuilder()
  buf.write_string("{\n")
  buf.write_string(
    "  \"file\": \"\{escape_json(result.dockerfile.source_name)}\",\n",
  )
  buf.write_string("  \"score\": \{result.score},\n")
  buf.write_string("  \"grade\": \"\{result.grade}\",\n")
  buf.write_string("  \"summary\": {\n")
  buf.write_string("    \"total\": \{result.diagnostics.length()},\n")
  buf.write_string("    \"errors\": \{errors},\n")
  buf.write_string("    \"warnings\": \{warnings},\n")
  buf.write_string("    \"info\": \{infos},\n")
  buf.write_string("    \"style\": \{styles},\n")
  buf.write_string("    \"fixable\": \{fixable},\n")
  buf.write_string("    \"stages\": \{result.graph.stages.length()},\n")
  let target_json = match result.graph.target_stage {
    Some(t) => "\{t}"
    None => "null"
  }
  buf.write_string("    \"target_stage\": \{target_json},\n")
  buf.write_string(
    "    \"unused_stages\": \{result.graph.unused_stages.length()}\n",
  )
  buf.write_string("  },\n")
  // Stages
  buf.write_string("  \"stages\": [")
  for i = 0; i < result.graph.stages.length(); i = i + 1 {
    let st = result.graph.stages[i]
    if i > 0 {
      buf.write_char(',')
    }
    let alias_json = match st.alias_name {
      Some(a) => "\"\{escape_json(a)}\""
      None => "null"
    }
    let img = @graph.format_from_image(st.from_spec)
    buf.write_string(
      "\n    {\"index\": \{st.index}, \"alias\": \{alias_json}, \"image\": \"\{escape_json(img)}\", \"line\": \{st.span.start_line}}",
    )
  }
  if !result.graph.stages.is_empty() {
    buf.write_string("\n  ")
  }
  buf.write_string("],\n")
  // Edges
  buf.write_string("  \"edges\": [")
  for i = 0; i < result.graph.edges.length(); i = i + 1 {
    let e = result.graph.edges[i]
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string(
      "\n    {\"from\": \{e.provider_stage}, \"to\": \{e.consumer_stage}, \"reason\": \"\{escape_json(e.reason)}\", \"line\": \{e.line}}",
    )
  }
  if !result.graph.edges.is_empty() {
    buf.write_string("\n  ")
  }
  buf.write_string("],\n")
  // Diagnostics
  buf.write_string("  \"diagnostics\": [")
  for i = 0; i < result.diagnostics.length(); i = i + 1 {
    let d = result.diagnostics[i]
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string("\n    {\n")
    buf.write_string("      \"rule_id\": \"\{escape_json(d.rule_id)}\",\n")
    buf.write_string("      \"severity\": \"\{d.severity.label()}\",\n")
    buf.write_string("      \"category\": \"\{d.category.label()}\",\n")
    buf.write_string("      \"start_line\": \{d.span.start_line},\n")
    buf.write_string("      \"end_line\": \{d.span.end_line},\n")
    buf.write_string("      \"message\": \"\{escape_json(d.message)}\",\n")
    buf.write_string(
      "      \"suggestion\": \"\{escape_json(d.suggestion)}\",\n",
    )
    buf.write_string("      \"fixable\": \{d.fixable}\n")
    buf.write_string("    }")
  }
  if !result.diagnostics.is_empty() {
    buf.write_string("\n  ")
  }
  buf.write_string("]\n}\n")
  buf.to_string()
}

///|
/// Format one or more lint results as a single SARIF 2.1.0 JSON document (compatible with GitHub Code Scanning).
pub fn format_sarif_multi(results : Array[@ast.LintResult]) -> String {
  let catalog = @rules.all_rules()
  let buf = StringBuilder()
  buf.write_string("{\n")
  buf.write_string(
    "  \"$schema\": \"https://json.schemastore.org/sarif-2.1.0.json\",\n",
  )
  buf.write_string("  \"version\": \"2.1.0\",\n")
  buf.write_string("  \"runs\": [\n    {\n")
  buf.write_string("      \"tool\": {\n")
  buf.write_string("        \"driver\": {\n")
  buf.write_string("          \"name\": \"MoonDockLint\",\n")
  buf.write_string("          \"version\": \"0.2.0\",\n")
  buf.write_string(
    "          \"informationUri\": \"https://github.com/STW135-2026/moondocklint\",\n",
  )
  buf.write_string("          \"rules\": [")
  for i = 0; i < catalog.length(); i = i + 1 {
    let r = catalog[i]
    if i > 0 {
      buf.write_char(',')
    }
    let anchor = r.id.to_lower()
    buf.write_string("\n            {\n")
    buf.write_string("              \"id\": \"\{escape_json(r.id)}\",\n")
    buf.write_string(
      "              \"shortDescription\": {\"text\": \"\{escape_json(r.title)}\"},\n",
    )
    buf.write_string(
      "              \"fullDescription\": {\"text\": \"\{escape_json(r.description)}\"},\n",
    )
    buf.write_string(
      "              \"helpUri\": \"https://github.com/STW135-2026/moondocklint/blob/main/docs/RULES.md#\{anchor}\",\n",
    )
    buf.write_string(
      "              \"defaultConfiguration\": {\"level\": \"\{r.severity.sarif_level()}\"},\n",
    )
    buf.write_string(
      "              \"properties\": {\"tags\": [\"dockerfile\", \"\{r.category.label()}\"], \"fixable\": \{r.fixable}}\n",
    )
    buf.write_string("            }")
  }
  buf.write_string("\n          ]\n        }\n      },\n")
  buf.write_string("      \"results\": [")
  let mut emitted = 0
  for result in results {
    for d in result.diagnostics {
      if emitted > 0 {
        buf.write_char(',')
      }
      emitted = emitted + 1
      buf.write_string("\n        {\n")
      buf.write_string("          \"ruleId\": \"\{escape_json(d.rule_id)}\",\n")
      buf.write_string(
        "          \"level\": \"\{d.severity.sarif_level()}\",\n",
      )
      buf.write_string(
        "          \"message\": {\"text\": \"\{escape_json(d.message)} Hint: \{escape_json(d.suggestion)}\"},\n",
      )
      buf.write_string("          \"locations\": [\n            {\n")
      buf.write_string("              \"physicalLocation\": {\n")
      buf.write_string(
        "                \"artifactLocation\": {\"uri\": \"\{escape_json(result.dockerfile.source_name)}\"},\n",
      )
      buf.write_string(
        "                \"region\": {\"startLine\": \{d.span.start_line}, \"endLine\": \{d.span.end_line}}\n",
      )
      buf.write_string("              }\n            }\n          ]\n")
      buf.write_string("        }")
    }
  }
  if emitted > 0 {
    buf.write_string("\n      ")
  }
  buf.write_string("]\n    }\n  ]\n}\n")
  buf.to_string()
}

///|
/// Format a lint result as SARIF 2.1.0 JSON (compatible with GitHub Code Scanning).
pub fn format_sarif(result : @ast.LintResult) -> String {
  format_sarif_multi([result])
}

///|
/// Escape text for GitHub Actions workflow command data payload.
fn escape_gh_data(s : String) -> String {
  let buf = StringBuilder()
  for c in s {
    match c {
      '%' => buf.write_string("%25")
      '\r' => buf.write_string("%0D")
      '\n' => buf.write_string("%0A")
      _ => buf.write_char(c)
    }
  }
  buf.to_string()
}

///|
/// Escape text for GitHub Actions workflow command property values.
fn escape_gh_prop(s : String) -> String {
  let buf = StringBuilder()
  for c in s {
    match c {
      '%' => buf.write_string("%25")
      '\r' => buf.write_string("%0D")
      '\n' => buf.write_string("%0A")
      ':' => buf.write_string("%3A")
      ',' => buf.write_string("%2C")
      _ => buf.write_char(c)
    }
  }
  buf.to_string()
}

///|
/// Format a lint result as GitHub Actions workflow annotations (`::error`, `::warning`, `::notice`).
pub fn format_github_annotations(result : @ast.LintResult) -> String {
  let buf = StringBuilder()
  let file = escape_gh_prop(result.dockerfile.source_name)
  for d in result.diagnostics {
    let level = match d.severity {
      @ast.Severity::Error => "error"
      @ast.Severity::Warning => "warning"
      @ast.Severity::Info | @ast.Severity::Style => "notice"
    }
    let title = escape_gh_prop("\{d.rule_id} (\{d.category.label()})")
    let body = escape_gh_data("\{d.message} Hint: \{d.suggestion}")
    buf.write_string(
      "::\{level} file=\{file},line=\{d.span.start_line},endLine=\{d.span.end_line},title=\{title}::\{body}\n",
    )
  }
  buf.to_string()
}

///|
/// Format a lint result as a Markdown report (suitable for GitHub PR comments).
pub fn format_markdown(result : @ast.LintResult) -> String {
  let (errors, warnings, infos, styles, fixable) = count_summary(
    result.diagnostics,
  )
  let buf = StringBuilder()
  buf.write_string(
    "## MoonDockLint Report: `\{result.dockerfile.source_name}`\n\n",
  )
  buf.write_string(
    "**Health Score:** `\{result.score}/100` (Grade **\{result.grade}**) | **Stages:** \{result.graph.stages.length()} | **Issues:** \{errors} errors, \{warnings} warnings, \{infos} info, \{styles} style | **Auto-fixable:** \{fixable}\n\n",
  )
  if result.diagnostics.is_empty() {
    buf.write_string("All checks passed with zero issues.\n\n")
  } else {
    buf.write_string(
      "| Line | Severity | Rule | Category | Message | Suggestion |\n",
    )
    buf.write_string("| :--- | :--- | :--- | :--- | :--- | :--- |\n")
    for d in result.diagnostics {
      let loc = if d.span.start_line == d.span.end_line {
        "L\{d.span.start_line}"
      } else {
        "L\{d.span.start_line}-L\{d.span.end_line}"
      }
      let msg = escape_md_cell(d.message)
      let sug = escape_md_cell(d.suggestion)
      buf.write_string(
        "| \{loc} | **\{d.severity.label().to_upper()}** | `\{d.rule_id}` | \{d.category.label()} | \{msg} | \{sug} |\n",
      )
    }
    buf.write_char('\n')
  }
  if !result.graph.stages.is_empty() {
    buf.write_string("### Multi-Stage Build Graph\n\n```mermaid\n")
    buf.write_string(@graph.render_mermaid(result.graph))
    buf.write_string("```\n")
  }
  buf.to_string()
}

///|
fn escape_md_cell(s : String) -> String {
  let buf = StringBuilder()
  for c in s {
    if c == '|' {
      buf.write_string("\\|")
    } else if c == '\n' {
      buf.write_char(' ')
    } else {
      buf.write_char(c)
    }
  }
  buf.to_string()
}

///|
/// Render a clean unified diff comparing original vs auto-fixed Dockerfile lines.
pub fn format_unified_diff(
  original : String,
  fixed : String,
  filename~ : String = "Dockerfile",
) -> String {
  let orig_lines = @parser.split_lines(original)
  let fix_lines = @parser.split_lines(fixed)
  let n = if orig_lines.length() > fix_lines.length() {
    orig_lines.length()
  } else {
    fix_lines.length()
  }
  let buf = StringBuilder()
  let mut changed = 0
  buf.write_string("--- a/\{filename}\n")
  buf.write_string("+++ b/\{filename}\n")
  let mut i = 0
  while i < n {
    let a = if i < orig_lines.length() { orig_lines[i] } else { "" }
    let b = if i < fix_lines.length() { fix_lines[i] } else { "" }
    if a != b {
      let start = i
      while i < n {
        let la = if i < orig_lines.length() { orig_lines[i] } else { "" }
        let lb = if i < fix_lines.length() { fix_lines[i] } else { "" }
        if la != lb {
          i = i + 1
        } else {
          break
        }
      }
      let count = i - start
      changed = changed + count
      buf.write_string("@@ -\{start + 1},\{count} +\{start + 1},\{count} @@\n")
      for k = start; k < i; k = k + 1 {
        let la = if k < orig_lines.length() { orig_lines[k] } else { "" }
        buf.write_string("-\{la}\n")
      }
      for k = start; k < i; k = k + 1 {
        let lb = if k < fix_lines.length() { fix_lines[k] } else { "" }
        buf.write_string("+\{lb}\n")
      }
    } else {
      i = i + 1
    }
  }
  if changed == 0 {
    return "(no safe auto-fixes applicable)\n"
  }
  buf.to_string()
}

///|
/// Format the complete rule catalog for terminal `--rules` output.
pub fn format_rules_table(catalog : Array[@ast.RuleInfo]) -> String {
  let buf = StringBuilder()
  buf.write_string("MoonDockLint Built-in Rules (\{catalog.length()} rules)\n")
  buf.write_string(
    "==============================================================================\n",
  )
  for r in catalog {
    let alias_str = match r.hadolint_alias {
      Some(a) => " [alias: \{a}]"
      None => ""
    }
    let fix_str = if r.fixable { " [fixable]" } else { "" }
    buf.write_string(
      "\{r.id}  (\{r.severity.label()} / \{r.category.label()})  \{r.title}\{alias_str}\{fix_str}\n",
    )
  }
  buf.to_string()
}

///|
/// Format the rule catalog as JSON (used by the interactive browser playground).
pub fn format_rules_json(catalog : Array[@ast.RuleInfo]) -> String {
  let buf = StringBuilder()
  buf.write_string("[")
  for i = 0; i < catalog.length(); i = i + 1 {
    let r = catalog[i]
    if i > 0 {
      buf.write_char(',')
    }
    let alias_json = match r.hadolint_alias {
      Some(a) => "\"\{escape_json(a)}\""
      None => "null"
    }
    buf.write_string(
      "\n  {\"id\": \"\{escape_json(r.id)}\", \"title\": \"\{escape_json(r.title)}\", \"severity\": \"\{r.severity.label()}\", \"category\": \"\{r.category.label()}\", \"fixable\": \{r.fixable}, \"hadolint_alias\": \{alias_json}, \"description\": \"\{escape_json(r.description)}\"}",
    )
  }
  if !catalog.is_empty() {
    buf.write_char('\n')
  }
  buf.write_string("]\n")
  buf.to_string()
}
