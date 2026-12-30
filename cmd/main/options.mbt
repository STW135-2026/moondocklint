///|
priv enum CliAction {
  ShowHelp
  ShowVersion
  ShowRules
  Run(CliOptions)
}

///|
priv struct CliOptions {
  format : String
  graph_mode : String?
  target_stage : String?
  output_file : String?
  config_file : String?
  dockerignore_file : String?
  trusted_registries : Array[String]
  required_labels : Array[String]
  show_fix : Bool
  show_diff : Bool
  write_fix : Bool
  use_color : Bool
  strict_pinning : Bool
  strict_pinning_set : Bool
  min_severity : @ast.Severity
  min_severity_set : Bool
  fail_on : String
  fail_on_set : Bool
  demo_name : String?
  target_files : Array[String]
  ignored_rules : Array[String]
}

///|
fn usage_text() -> String {
  let text =
    #|MoonDockLint v0.3.0 — Pure MoonBit Dockerfile Static Analyzer & Build Graph Inspector
    #|
    #|Usage:
    #|  moondocklint [OPTIONS] <Dockerfile|-> [Dockerfile...]
    #|  moondocklint --demo [node|python|multistage|buildkit|good] [OPTIONS]
    #|  moon run cmd/main -- [OPTIONS] <Dockerfile>
    #|
    #|Options:
    #|  -f, --format <fmt>              Output format: text (default), json, sarif, markdown, github
    #|  -g, --graph [mode]              Render multi-stage DAG: ascii (default), mermaid, svg
    #|      --target <stage>            Analyze reachability & runtime rules for a specific stage alias/index
    #|  -o, --output <file>             Write formatted report or graph output to <file> (UTF-8)
    #|  -c, --config <file>             Load project policy from `.moondocklint.json`
    #|      --dockerignore <file>       Cross-check `.dockerignore` against broad `COPY . .` (MDL037)
    #|      --trusted-registry <list>   Comma-separated allowed base image/registry prefixes (MDL038)
    #|      --require-label <list>      Comma-separated required OCI LABEL keys on target stage (MDL039)
    #|      --fix                       Print auto-fixed Dockerfile to stdout
    #|      --diff                      Print unified diff of safe auto-fixes
    #|      --write                     Apply safe auto-fixes directly to target file(s)
    #|      --ignore <ids>              Comma-separated rule IDs to ignore (e.g., MDL001,DL3007)
    #|      --min-severity <lvl>        Minimum severity: error, warning, info, style (default)
    #|      --strict-pinning            Upgrade unpinned package versions (MDL032) to Warning
    #|      --fail-on <lvl>             Exit 1 when issues >= error|warning|info|style|none (default: error)
    #|      --no-color                  Disable ANSI colors in terminal output
    #|      --rules                     List all 40 built-in lint rules
    #|      --demo [name]               Run built-in demo: node (default), python, multistage, buildkit, good
    #|  -v, --version                   Show version
    #|  -h, --help                      Show this help message
    #|
    #|Exit codes:
    #|  0  No issues meeting --fail-on threshold (or informational command succeeded)
    #|  1  Lint issues met --fail-on threshold, or target file could not be read/written
    #|  2  Invalid command-line arguments, invalid config JSON, or unknown --target stage
    #|
    #|Examples:
    #|  moondocklint examples/good_go.Dockerfile --graph
    #|  moondocklint examples/good_go.Dockerfile --config examples/policy.moondocklint.json
    #|  moondocklint examples/bad_node.Dockerfile --dockerignore examples/sample.dockerignore --fail-on none
    #|  moondocklint examples/bad_buildkit.Dockerfile --target dev --graph --fail-on none
    #|  moondocklint examples/bad_python.Dockerfile --format sarif -o results.sarif --fail-on none
    #|  cat examples/good_go.Dockerfile | moondocklint - --format json
  text
}

///|
fn split_csv(s : String) -> Array[String] {
  let out : Array[String] = []
  let buf = StringBuilder()
  for c in s {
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
/// Normalize CLI arguments across native, wasm, and Node.js JS targets.
fn extract_user_args(raw : Array[String]) -> Array[String] {
  let n = raw.length()
  if n <= 1 {
    return []
  }
  let mut start = 1
  if n >= 2 && (raw[1].has_suffix(".js") || raw[1].has_suffix(".mjs")) {
    start = 2
  }
  let out : Array[String] = []
  for i = start; i < n; i = i + 1 {
    out.push(raw[i])
  }
  out
}

///|
/// Parse and validate CLI arguments before performing any file I/O.
fn parse_options(raw_args : Array[String]) -> Result[CliAction, String] {
  let args = extract_user_args(raw_args)
  if args.is_empty() {
    return Ok(ShowHelp)
  }

  let mut format = "text"
  let mut graph_mode : String? = None
  let mut target_stage : String? = None
  let mut output_file : String? = None
  let mut config_file : String? = None
  let mut dockerignore_file : String? = None
  let trusted_registries : Array[String] = []
  let required_labels : Array[String] = []
  let mut show_fix = false
  let mut show_diff = false
  let mut write_fix = false
  let mut use_color = true
  let mut strict_pinning = false
  let mut strict_pinning_set = false
  let mut min_severity = @ast.Severity::Style
  let mut min_severity_set = false
  let mut fail_on = "error"
  let mut fail_on_set = false
  let mut demo_name : String? = None
  let target_files : Array[String] = []
  let ignored_rules : Array[String] = []

  let mut i = 0
  let n = args.length()
  while i < n {
    let arg = args[i]
    match arg {
      "-h" | "--help" => return Ok(ShowHelp)
      "-v" | "--version" => return Ok(ShowVersion)
      "--rules" => return Ok(ShowRules)
      "--no-color" => {
        use_color = false
        i = i + 1
      }
      "--fix" => {
        show_fix = true
        i = i + 1
      }
      "--diff" => {
        show_diff = true
        i = i + 1
      }
      "--write" => {
        write_fix = true
        i = i + 1
      }
      "--strict-pinning" => {
        strict_pinning = true
        strict_pinning_set = true
        i = i + 1
      }
      "-f" | "--format" =>
        if i + 1 < n {
          let fmt = args[i + 1].to_lower()
          match fmt {
            "text" | "json" | "sarif" | "markdown" | "md" | "github" => {
              format = fmt
              i = i + 2
            }
            _ =>
              return Err(
                "unsupported --format `\{args[i + 1]}` (use text|json|sarif|markdown|github)",
              )
          }
        } else {
          return Err(
            "--format requires an argument (text|json|sarif|markdown|github)",
          )
        }
      "-g" | "--graph" =>
        if i + 1 < n &&
          (
            args[i + 1] == "ascii" ||
            args[i + 1] == "mermaid" ||
            args[i + 1] == "svg"
          ) {
          graph_mode = Some(args[i + 1])
          i = i + 2
        } else {
          graph_mode = Some("ascii")
          i = i + 1
        }
      "--target" =>
        if i + 1 < n && !args[i + 1].has_prefix("-") {
          target_stage = Some(args[i + 1])
          i = i + 2
        } else {
          return Err("--target requires a stage alias or numeric index")
        }
      "-o" | "--output" =>
        if i + 1 < n && !args[i + 1].has_prefix("-") {
          output_file = Some(args[i + 1])
          i = i + 2
        } else {
          return Err("--output requires a destination file path")
        }
      "-c" | "--config" =>
        if i + 1 < n && !args[i + 1].has_prefix("-") {
          config_file = Some(args[i + 1])
          i = i + 2
        } else {
          return Err("--config requires a JSON policy file path")
        }
      "--dockerignore" =>
        if i + 1 < n && !args[i + 1].has_prefix("-") {
          dockerignore_file = Some(args[i + 1])
          i = i + 2
        } else {
          return Err("--dockerignore requires a file path")
        }
      "--trusted-registry" =>
        if i + 1 < n {
          for r in split_csv(args[i + 1]) {
            trusted_registries.push(r)
          }
          i = i + 2
        } else {
          return Err("--trusted-registry requires comma-separated prefixes")
        }
      "--require-label" =>
        if i + 1 < n {
          for l in split_csv(args[i + 1]) {
            required_labels.push(l)
          }
          i = i + 2
        } else {
          return Err("--require-label requires comma-separated label keys")
        }
      "--ignore" =>
        if i + 1 < n {
          for r in split_csv(args[i + 1]) {
            ignored_rules.push(r)
          }
          i = i + 2
        } else {
          return Err("--ignore requires comma-separated rule IDs")
        }
      "--min-severity" =>
        if i + 1 < n {
          match @ast.Severity::from_string(args[i + 1]) {
            Some(sev) => {
              min_severity = sev
              min_severity_set = true
              i = i + 2
            }
            None =>
              return Err(
                "invalid --min-severity `\{args[i + 1]}` (use error|warning|info|style)",
              )
          }
        } else {
          return Err(
            "--min-severity requires an argument (error|warning|info|style)",
          )
        }
      "--fail-on" =>
        if i + 1 < n {
          let lvl = args[i + 1].to_lower()
          match lvl {
            "error" | "warning" | "info" | "style" | "none" => {
              fail_on = lvl
              fail_on_set = true
              i = i + 2
            }
            _ =>
              return Err(
                "invalid --fail-on `\{args[i + 1]}` (use error|warning|info|style|none)",
              )
          }
        } else {
          return Err("--fail-on requires error|warning|info|style|none")
        }
      "--demo" =>
        if i + 1 < n && !args[i + 1].has_prefix("-") {
          let d = args[i + 1].to_lower()
          match d {
            "node" | "python" | "multistage" | "buildkit" | "good" => {
              demo_name = Some(d)
              i = i + 2
            }
            _ =>
              return Err(
                "unknown --demo preset `\{args[i + 1]}` (use node|python|multistage|buildkit|good)",
              )
          }
        } else {
          demo_name = Some("node")
          i = i + 1
        }
      "-" => {
        target_files.push("-")
        i = i + 1
      }
      _ =>
        if arg.has_prefix("-") {
          return Err("unknown option `\{arg}`")
        } else {
          target_files.push(arg)
          i = i + 1
        }
    }
  }

  if demo_name is None && target_files.is_empty() {
    return Err("please specify a Dockerfile path, `-` for stdin, or `--demo`")
  }
  if write_fix {
    if target_files.is_empty() {
      return Err("--write requires a target file path (cannot write `--demo`)")
    }
    for tf in target_files {
      if tf == "-" {
        return Err("--write cannot be used with stdin (`-`)")
      }
    }
  }

  Ok(
    Run({
      format,
      graph_mode,
      target_stage,
      output_file,
      config_file,
      dockerignore_file,
      trusted_registries,
      required_labels,
      show_fix,
      show_diff,
      write_fix,
      use_color,
      strict_pinning,
      strict_pinning_set,
      min_severity,
      min_severity_set,
      fail_on,
      fail_on_set,
      demo_name,
      target_files,
      ignored_rules,
    }),
  )
}
