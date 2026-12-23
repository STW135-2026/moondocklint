///|
/// Print text to stdout without adding a redundant trailing newline if already terminated.
fn write_output(s : String) -> Unit {
  if s == "" {
    return
  }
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
/// Deliver rendered output either to `--output <file>` (UTF-8) or stdout.
fn emit_output(content : String, output_file : String?) -> Bool {
  match output_file {
    Some(out_path) =>
      try {
        @fs.write_string_to_file(out_path, content)
        true
      } catch {
        @fs.IOError(msg) => {
          write_stderr("error: failed to write `\{out_path}`: \{msg}\n")
          false
        }
      }
    None => {
      write_output(content)
      true
    }
  }
}

///|
/// Check whether any diagnostic in `result` meets the `--fail-on` threshold.
fn exceeds_fail_threshold(result : @ast.LintResult, fail_on : String) -> Bool {
  let min_rank = match fail_on {
    "error" => 4
    "warning" => 3
    "info" => 2
    "style" => 1
    _ => 99
  }
  for d in result.diagnostics {
    if d.severity.rank() >= min_rank {
      return true
    }
  }
  false
}

///|
fn main {
  let opts = match parse_options(@env.args()) {
    Ok(ShowHelp) => {
      println(usage_text())
      return
    }
    Ok(ShowVersion) => {
      println("moondocklint 0.2.0")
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

  // Load all input (source_name, source_text, writable_path_opt) tuples
  let inputs : Array[(String, String, String?)] = []
  match opts.demo_name {
    Some(d) => {
      let (name, src) = @lib.demo_dockerfile(d)
      inputs.push((name, src, None))
    }
    None =>
      for path in opts.target_files {
        try {
          let content = @fs.read_file_to_string(path)
          inputs.push((path, content, Some(path)))
        } catch {
          @fs.IOError(msg) => {
            write_stderr("error: failed to read `\{path}`: \{msg}\n")
            @sys.exit(1)
            return
          }
        }
      }
  }

  // Handle auto-fix modes
  if opts.show_fix || opts.show_diff || opts.write_fix {
    if opts.write_fix {
      for item in inputs {
        let (source_name, source, path_opt) = item
        let fix = @lib.autofix(source, source_name~)
        match path_opt {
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
                return
              }
            }
          None => {
            write_stderr("error: --write requires a target file path\n")
            @sys.exit(2)
            return
          }
        }
      }
      return
    }
    if opts.show_diff {
      let buf = StringBuilder()
      for i = 0; i < inputs.length(); i = i + 1 {
        let (source_name, source, _) = inputs[i]
        let fix = @lib.autofix(source, source_name~)
        if i > 0 {
          buf.write_char('\n')
        }
        buf.write_string(
          @lib.format_unified_diff(
            source,
            fix.fixed_source,
            filename=source_name,
          ),
        )
      }
      if !emit_output(buf.to_string(), opts.output_file) {
        @sys.exit(1)
      }
      return
    }
    if opts.show_fix {
      let buf = StringBuilder()
      for i = 0; i < inputs.length(); i = i + 1 {
        let (source_name, source, _) = inputs[i]
        let fix = @lib.autofix(source, source_name~)
        if i > 0 {
          buf.write_string("\n# --- \{source_name} ---\n")
        }
        buf.write_string(fix.fixed_source)
        if !fix.fixed_source.has_suffix("\n") {
          buf.write_char('\n')
        }
      }
      if !emit_output(buf.to_string(), opts.output_file) {
        @sys.exit(1)
      }
      return
    }
  }

  let config : @ast.LintConfig = {
    ignored_rules: opts.ignored_rules,
    min_severity: opts.min_severity,
    strict_pinning: opts.strict_pinning,
  }
  let results : Array[@ast.LintResult] = []
  for item in inputs {
    let (source_name, source, _) = item
    // Validate explicit --target stage before linting
    match opts.target_stage {
      Some(req) => {
        let probe_graph = @lib.analyze_graph(source, source_name~)
        if @lib.find_stage_index(probe_graph, req) is None {
          write_stderr(
            "error: target stage `\{req}` not found in `\{source_name}`\n",
          )
          @sys.exit(2)
          return
        }
      }
      None => ()
    }
    results.push(
      @lib.lint_with_config(
        source,
        config,
        source_name~,
        target_stage=opts.target_stage,
      ),
    )
  }

  // Handle standalone Mermaid/SVG graph export
  match opts.graph_mode {
    Some("mermaid") => {
      let buf = StringBuilder()
      for i = 0; i < results.length(); i = i + 1 {
        if i > 0 {
          buf.write_char('\n')
        }
        buf.write_string(@lib.render_dag_mermaid(results[i].graph))
      }
      if !emit_output(buf.to_string(), opts.output_file) {
        @sys.exit(1)
      }
      return
    }
    Some("svg") => {
      let buf = StringBuilder()
      for i = 0; i < results.length(); i = i + 1 {
        if i > 0 {
          buf.write_char('\n')
        }
        buf.write_string(@lib.render_dag_svg(results[i].graph))
        buf.write_char('\n')
      }
      if !emit_output(buf.to_string(), opts.output_file) {
        @sys.exit(1)
      }
      return
    }
    _ => ()
  }

  let show_ascii_graph = opts.graph_mode is Some("ascii")
  let rendered = match opts.format {
    "json" =>
      if results.length() == 1 {
        @lib.format_json(results[0])
      } else {
        let buf = StringBuilder()
        buf.write_string("[\n")
        for i = 0; i < results.length(); i = i + 1 {
          if i > 0 {
            buf.write_string(",\n")
          }
          buf.write_string(@lib.format_json(results[i]))
        }
        buf.write_string("]\n")
        buf.to_string()
      }
    "sarif" => @lib.format_sarif_multi(results)
    "markdown" | "md" => {
      let buf = StringBuilder()
      for i = 0; i < results.length(); i = i + 1 {
        if i > 0 {
          buf.write_string("\n---\n\n")
        }
        buf.write_string(@lib.format_markdown(results[i]))
      }
      buf.to_string()
    }
    "github" => {
      let buf = StringBuilder()
      for r in results {
        buf.write_string(@lib.format_github(r))
      }
      buf.to_string()
    }
    "text" => {
      let buf = StringBuilder()
      for i = 0; i < results.length(); i = i + 1 {
        if i > 0 {
          buf.write_char('\n')
        }
        buf.write_string(
          @lib.format_terminal(
            results[i],
            use_color=opts.use_color,
            show_graph=show_ascii_graph,
          ),
        )
      }
      buf.to_string()
    }
    _ => {
      write_stderr("error: unsupported --format `\{opts.format}`\n")
      @sys.exit(2)
      return
    }
  }

  if !emit_output(rendered, opts.output_file) {
    @sys.exit(1)
    return
  }

  for r in results {
    if exceeds_fail_threshold(r, opts.fail_on) {
      @sys.exit(1)
      return
    }
  }
}
