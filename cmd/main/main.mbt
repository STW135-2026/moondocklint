///|
/// Print text to stdout without adding a redundant trailing newline if already terminated.
fn write_output(s : String) -> Unit {
  if s.has_suffix("\n") {
    let chars = s.to_array()
    let buf = StringBuilder()
    for i = 0; i < chars.length() - 1; i = i + 1 {
      buf.write_char(chars[i])
    }
    println(buf.to_string())
  } else {
    println(s)
  }
}

///|
fn main {
  let opts = match parse_options(@env.args()) {
    Ok(ShowHelp) => {
      println(usage_text())
      return
    }
    Ok(ShowVersion) => {
      println("moondocklint 0.1.0")
      return
    }
    Ok(ShowRules) => {
      write_output(@lib.format_rules_table())
      return
    }
    Ok(Run(opts)) => opts
    Err(message) => {
      write_stderr("error: \{message}\nUse --help for usage.\n")
      @sys.exit(2)
      return
    }
  }

  let (source_name, source) = match (opts.demo_name, opts.target_file) {
    (Some(d), _) => @lib.demo_dockerfile(d)
    (None, Some(path)) =>
      try {
        let content = @fs.read_file_to_string(path)
        (path, content)
      } catch {
        @fs.IOError(msg) => {
          write_stderr("error: failed to read `\{path}`: \{msg}\n")
          @sys.exit(1)
          return
        }
      }
    (None, None) => {
      write_stderr("error: missing Dockerfile input\n")
      @sys.exit(2)
      return
    }
  }

  // Handle auto-fix modes
  if opts.show_fix || opts.show_diff || opts.write_fix {
    let fix = @lib.autofix(source, source_name~)
    if opts.write_fix {
      match opts.target_file {
        Some(path) =>
          try {
            @fs.write_string_to_file(path, fix.fixed_source)
            println(
              "Applied \{fix.applied.length()} safe auto-fix(es) to \{path}.",
            )
          } catch {
            @fs.IOError(msg) => {
              write_stderr("error: failed to write `\{path}`: \{msg}\n")
              @sys.exit(1)
            }
          }
        None => {
          write_stderr("error: --write requires a target file path\n")
          @sys.exit(2)
        }
      }
      return
    }
    if opts.show_diff {
      write_output(
        @lib.format_unified_diff(source, fix.fixed_source, filename=source_name),
      )
      return
    }
    if opts.show_fix {
      println(fix.fixed_source)
      return
    }
  }

  let config : @ast.LintConfig = {
    ignored_rules: opts.ignored_rules,
    min_severity: opts.min_severity,
    strict_pinning: opts.strict_pinning,
  }
  let result = @lib.lint_with_config(source, config, source_name~)

  match opts.graph_mode {
    Some("mermaid") => {
      write_output(@lib.render_dag_mermaid(result.graph))
      return
    }
    Some("svg") => {
      println(@lib.render_dag_svg(result.graph))
      return
    }
    _ => ()
  }

  let show_ascii_graph = opts.graph_mode is Some("ascii")
  match opts.format {
    "json" => write_output(@lib.format_json(result))
    "sarif" => write_output(@lib.format_sarif(result))
    "markdown" | "md" => write_output(@lib.format_markdown(result))
    "text" =>
      write_output(
        @lib.format_terminal(
          result,
          use_color=opts.use_color,
          show_graph=show_ascii_graph,
        ),
      )
    _ => {
      write_stderr("error: unsupported --format `\{opts.format}`\n")
      @sys.exit(2)
      return
    }
  }

  let mut has_error = false
  let mut has_warning = false
  for d in result.diagnostics {
    match d.severity {
      @ast.Severity::Error => has_error = true
      @ast.Severity::Warning => has_warning = true
      _ => ()
    }
  }
  if opts.fail_on == "error" && has_error {
    @sys.exit(1)
  } else if opts.fail_on == "warning" && (has_error || has_warning) {
    @sys.exit(1)
  }
}
