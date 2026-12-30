///|
/// Check whether a RUN command uses `cd ...` at the start of any shell segment.
fn has_cd_command(cmd : String) -> Bool {
  let segments = split_shell_segments(cmd)
  for seg in segments {
    let tokens = @parser.split_shell_tokens(seg)
    if tokens.length() >= 2 && tokens[0] == "cd" {
      return true
    }
  }
  false
}

///|
/// Check whether a WORKDIR path is absolute (`/`, `$VAR`, or Windows `C:\`).
fn is_absolute_workdir(path : String) -> Bool {
  let t = @parser.trim_ws(path)
  if t == "" {
    return false
  }
  if t.has_prefix("/") || t.has_prefix("$") || t.has_prefix("~") {
    return true
  }
  let chars = t.to_array()
  // Windows drive path like C:\app or C:/app
  chars.length() >= 3 &&
  ((chars[0] >= 'A' && chars[0] <= 'Z') || (chars[0] >= 'a' && chars[0] <= 'z')) &&
  chars[1] == ':' &&
  (chars[2] == '\\' || chars[2] == '/')
}

///|
/// Check whether a RUN command or stage SHELL enables `pipefail`.
fn enables_pipefail_inline(cmd : String) -> Bool {
  cmd.contains("set -o pipefail") ||
  cmd.contains("set -euo pipefail") ||
  cmd.contains("set -eo pipefail") ||
  cmd.contains("pipefail")
}

///|
/// Detect unpinned packages in `apt-get install`, `apk add`, or `pip install` (excluding `-r requirements.txt`).
fn find_unpinned_packages(cmd : String) -> Array[String] {
  let unpinned : Array[String] = []
  let segments = split_shell_segments(cmd)
  for seg in segments {
    let tokens = @parser.split_shell_tokens(seg)
    let n = tokens.length()
    if n < 3 {
      continue
    }
    // apt-get install pkg1 pkg2
    let mut mode = ""
    let mut start_idx = -1
    for i = 0; i + 1 < n; i = i + 1 {
      if (tokens[i] == "apt-get" || tokens[i] == "apt") &&
        tokens[i + 1] == "install" {
        mode = "apt"
        start_idx = i + 2
        break
      }
      if tokens[i] == "apk" && tokens[i + 1] == "add" {
        mode = "apk"
        start_idx = i + 2
        break
      }
      if (tokens[i] == "pip" || tokens[i] == "pip3") &&
        tokens[i + 1] == "install" {
        mode = "pip"
        start_idx = i + 2
        break
      }
    }
    if start_idx < 0 {
      continue
    }
    let mut skip_next = false
    for j = start_idx; j < n; j = j + 1 {
      let tok = tokens[j]
      if skip_next {
        skip_next = false
        continue
      }
      if tok == "-r" ||
        tok == "--requirement" ||
        tok == "-c" ||
        tok == "--constraint" ||
        tok == "-t" ||
        tok == "--target-release" ||
        tok == "--virtual" {
        skip_next = true
        continue
      }
      if tok.has_prefix("-") ||
        tok == "." ||
        tok.has_prefix("./") ||
        tok.has_prefix("/") ||
        tok.has_prefix("$") ||
        tok.contains("http://") ||
        tok.contains("https://") {
        continue
      }
      let is_pinned = match mode {
        "apt" => tok.contains("=")
        "apk" => tok.contains("=") || tok.contains("<") || tok.contains(">")
        "pip" =>
          tok.contains("==") ||
          tok.contains(">=") ||
          tok.contains("<=") ||
          tok.contains("~=") ||
          tok.contains("@")
        _ => true
      }
      if !is_pinned {
        unpinned.push(tok)
      }
    }
  }
  unpinned
}

///|
/// Check whether a character is a valid shell/ARG identifier character.
fn is_arg_ident_char(c : Char) -> Bool {
  (c >= 'A' && c <= 'Z') ||
  (c >= 'a' && c <= 'z') ||
  (c >= '0' && c <= '9') ||
  c == '_'
}

///|
/// Extract variable names referenced via `$VAR` or `${VAR...}` in a `FROM` argument string.
fn extract_from_var_refs(s : String) -> Array[String] {
  let chars = s.to_array()
  let n = chars.length()
  let refs : Array[String] = []
  let mut i = 0
  while i < n {
    if chars[i] == '$' && i + 1 < n {
      if chars[i + 1] == '{' {
        let mut j = i + 2
        let buf = StringBuilder()
        while j < n && is_arg_ident_char(chars[j]) {
          buf.write_char(chars[j])
          j = j + 1
        }
        let name = buf.to_string()
        if name != "" {
          refs.push(name)
        }
        while j < n && chars[j] != '}' {
          j = j + 1
        }
        i = if j < n { j + 1 } else { n }
      } else if is_arg_ident_char(chars[i + 1]) {
        let mut j = i + 1
        let buf = StringBuilder()
        while j < n && is_arg_ident_char(chars[j]) {
          buf.write_char(chars[j])
          j = j + 1
        }
        let name = buf.to_string()
        if name != "" {
          refs.push(name)
        }
        i = j
      } else {
        i = i + 1
      }
    } else {
      i = i + 1
    }
  }
  refs
}

///|
/// Check whether a variable name is a built-in BuildKit automatic platform ARG.
fn is_builtin_buildkit_arg(name : String) -> Bool {
  name == "TARGETPLATFORM" ||
  name == "TARGETOS" ||
  name == "TARGETARCH" ||
  name == "TARGETVARIANT" ||
  name == "BUILDPLATFORM" ||
  name == "BUILDOS" ||
  name == "BUILDARCH" ||
  name == "BUILDVARIANT"
}

///|
/// Check whether a RUN command executes a system-wide package upgrade
/// (`apt-get upgrade`, `apt-get dist-upgrade`, `apk upgrade`, `yum`/`dnf upgrade|update`).
fn detect_system_package_upgrade(cmd : String) -> String? {
  let segments = split_shell_segments(cmd)
  for seg in segments {
    let tokens = @parser.split_shell_tokens(seg)
    let mut tool = ""
    for tok in tokens {
      if tok == "apt-get" ||
        tok == "apt" ||
        tok == "apk" ||
        tok == "yum" ||
        tok == "dnf" {
        tool = tok
        continue
      }
      if tool == "" || tok.has_prefix("-") {
        continue
      }
      if (tool == "apt-get" || tool == "apt") &&
        (tok == "upgrade" || tok == "dist-upgrade" || tok == "full-upgrade") {
        return Some("\{tool} \{tok}")
      }
      if tool == "apk" && tok == "upgrade" {
        return Some("apk upgrade")
      }
      if (tool == "yum" || tool == "dnf") &&
        (tok == "upgrade" || tok == "update") {
        return Some("\{tool} \{tok}")
      }
      break
    }
  }
  None
}

///|
/// Detect invocation of unstable interactive `apt` CLI (instead of `apt-get`) in RUN commands.
fn detect_unstable_apt_cli(cmd : String) -> String? {
  let segments = split_shell_segments(cmd)
  for seg in segments {
    let tokens = @parser.split_shell_tokens(seg)
    let mut idx = 0
    while idx < tokens.length() {
      let tok = tokens[idx]
      if tok.contains("=") && !tok.has_prefix("-") && !tok.has_prefix("=") {
        idx = idx + 1
        continue
      }
      if tok == "apt" {
        for j = idx + 1; j < tokens.length(); j = j + 1 {
          let sub = tokens[j]
          if sub.has_prefix("-") {
            continue
          }
          if sub == "update" ||
            sub == "install" ||
            sub == "upgrade" ||
            sub == "dist-upgrade" ||
            sub == "full-upgrade" ||
            sub == "remove" ||
            sub == "purge" {
            return Some("apt \{sub}")
          }
          break
        }
      }
      break
    }
  }
  None
}

///|
/// Compute whether a stage inherits `SHELL [..., "pipefail", ...]` from ancestor stages.
fn inherited_shell_pipefail(graph : @ast.StageGraph, stage_idx : Int32) -> Bool {
  let chain = stage_inheritance_chain(graph, stage_idx)
  let mut has_pf = false
  for i = 0; i + 1 < chain.length(); i = i + 1 {
    for inst in chain[i].instructions {
      match inst.kind {
        @ast.InstructionKind::Shell(args) => {
          let mut found = false
          for a in args {
            if a == "pipefail" {
              found = true
            }
          }
          has_pf = found
        }
        _ => ()
      }
    }
  }
  has_pf
}

///|
/// Run Multi-Stage (MDL019-MDL021, MDL034), Reliability (MDL022-MDL027, MDL030, MDL032-MDL033, MDL036),
/// and Style (MDL028, MDL029, MDL031) rules.
pub fn run_reliability_and_style_rules(
  df : @ast.Dockerfile,
  graph : @ast.StageGraph,
  strict_pinning : Bool,
  out : Array[@ast.Diagnostic],
) -> Unit {
  // Check empty Dockerfile with no FROM
  if graph.stages.is_empty() && !df.instructions.is_empty() {
    out.push({
      rule_id: "MDL000",
      severity: @ast.Severity::Error,
      category: @ast.Category::Reliability,
      span: df.instructions[0].span,
      message: "Dockerfile has no `FROM` instruction.",
      suggestion: "Start the Dockerfile with a `FROM <image>:<tag>` instruction.",
      fixable: false,
    })
  }

  // Collect global ARG names declared before the first FROM (for MDL034)
  let declared_global_args : Map[String, Bool] = Map([])
  for ginst in graph.global_args {
    match ginst.kind {
      @ast.InstructionKind::Arg(kvs) =>
        for kv in kvs {
          declared_global_args.set(kv.key, true)
        }
      _ => ()
    }
  }

  // Helper to locate a stage's FROM instruction for inline ignore support
  let from_insts : Array[@ast.Instruction] = []
  for inst in df.instructions {
    match inst.kind {
      @ast.InstructionKind::From(spec) => {
        from_insts.push(inst)
        // MDL034: Undefined ARG referenced in FROM
        if !is_inst_ignored(inst, "MDL034") {
          let parts : Array[String] = [spec.image]
          match spec.tag {
            Some(t) => parts.push(t)
            None => ()
          }
          match spec.digest {
            Some(d) => parts.push(d)
            None => ()
          }
          match spec.platform {
            Some(p) => parts.push(p)
            None => ()
          }
          let reported : Array[String] = []
          for part in parts {
            for var_name in extract_from_var_refs(part) {
              if !is_builtin_buildkit_arg(var_name) &&
                !(declared_global_args.get(var_name) is Some(true)) {
                let mut already = false
                for r in reported {
                  if r == var_name {
                    already = true
                    break
                  }
                }
                if !already {
                  reported.push(var_name)
                  out.push({
                    rule_id: "MDL034",
                    severity: @ast.Severity::Error,
                    category: @ast.Category::MultiStage,
                    span: inst.span,
                    message: "Undefined global `ARG \{var_name}` referenced in `FROM` instruction.",
                    suggestion: "Declare `ARG \{var_name}=<default>` before the first `FROM` instruction so it is in scope.",
                    fixable: false,
                  })
                }
              }
            }
          }
        }
      }
      _ => ()
    }
  }

  // MDL019: Unused build stages
  for u_idx in graph.unused_stages {
    let st = graph.stages[u_idx]
    let ignored = u_idx < from_insts.length() &&
      is_inst_ignored(from_insts[u_idx], "MDL019")
    if !ignored {
      let label = match st.alias_name {
        Some(a) => "`\{a}` (stage \{u_idx})"
        None => "stage \{u_idx}"
      }
      out.push({
        rule_id: "MDL019",
        severity: @ast.Severity::Warning,
        category: @ast.Category::MultiStage,
        span: st.span,
        message: "Build stage \{label} is never referenced by the final stage.",
        suggestion: "Remove this unused stage or copy its artifacts into a downstream stage with `COPY --from`.",
        fixable: false,
      })
    }
  }

  // MDL020: Duplicate stage aliases
  for dup in graph.duplicate_aliases {
    let (alias_name, first_line, dup_line) = dup
    out.push({
      rule_id: "MDL020",
      severity: @ast.Severity::Error,
      category: @ast.Category::MultiStage,
      span: @ast.Span::single(dup_line),
      message: "Duplicate stage alias `\{alias_name}` (previously defined at line \{first_line}).",
      suggestion: "Rename this stage alias so every `FROM ... AS <alias>` name is unique.",
      fixable: false,
    })
  }

  // MDL021: Invalid or forward --from stage references
  for inv in graph.invalid_from_refs {
    let (consumer_idx, ref_name, line) = inv
    out.push({
      rule_id: "MDL021",
      severity: @ast.Severity::Error,
      category: @ast.Category::MultiStage,
      span: @ast.Span::single(line),
      message: "Invalid or forward stage reference `--from=\{ref_name}` in stage \{consumer_idx}.",
      suggestion: "Reference an earlier stage alias/index defined before stage \{consumer_idx}, or specify a tagged external image.",
      fixable: false,
    })
  }

  // Global instruction checks (MDL028, MDL029, MDL030, MDL031)
  for inst in df.instructions {
    // MDL031: Uppercase instruction keyword convention
    if inst.raw_keyword != inst.keyword && !is_inst_ignored(inst, "MDL031") {
      out.push({
        rule_id: "MDL031",
        severity: @ast.Severity::Style,
        category: @ast.Category::Style,
        span: inst.span,
        message: "Instruction `\{inst.raw_keyword}` should be uppercase (`\{inst.keyword}`).",
        suggestion: "Replace `\{inst.raw_keyword}` with `\{inst.keyword}` for consistent Dockerfile style.",
        fixable: true,
      })
    }

    match inst.kind {
      @ast.InstructionKind::Maintainer(author) =>
        if !is_inst_ignored(inst, "MDL028") {
          out.push({
            rule_id: "MDL028",
            severity: @ast.Severity::Warning,
            category: @ast.Category::Style,
            span: inst.span,
            message: "`MAINTAINER` is deprecated since Docker 1.13.",
            suggestion: "Replace with `LABEL org.opencontainers.image.authors=\"\{author}\"`.",
            fixable: true,
          })
        }
      @ast.InstructionKind::Env(kvs, is_legacy) =>
        if is_legacy && !is_inst_ignored(inst, "MDL029") {
          let example = if kvs.length() > 0 {
            match kvs[0].value {
              Some(v) => "ENV \{kvs[0].key}=\"\{v}\""
              None => "ENV \{kvs[0].key}="
            }
          } else {
            "ENV KEY=VALUE"
          }
          out.push({
            rule_id: "MDL029",
            severity: @ast.Severity::Style,
            category: @ast.Category::Style,
            span: inst.span,
            message: "Legacy `ENV key value` syntax is discouraged.",
            suggestion: "Use modern `key=value` syntax: `\{example}`.",
            fixable: true,
          })
        }
      @ast.InstructionKind::Copy(spec) =>
        if !spec.is_heredoc &&
          spec.sources.length() > 1 &&
          spec.dest != "" &&
          !spec.dest.has_suffix("/") &&
          !is_inst_ignored(inst, "MDL030") {
          out.push({
            rule_id: "MDL030",
            severity: @ast.Severity::Error,
            category: @ast.Category::Reliability,
            span: inst.span,
            message: "`COPY` with \{spec.sources.length()} sources must end destination `\{spec.dest}` with `/`.",
            suggestion: "Change destination to `\{spec.dest}/` so Docker treats it unambiguously as a directory.",
            fixable: true,
          })
        }
      _ => ()
    }
  }

  // Per-stage checks (MDL022-MDL027, MDL032-MDL033, MDL036)
  for st in graph.stages {
    let mut cmd_count = 0
    let mut entrypoint_count = 0
    let mut shell_has_pipefail = inherited_shell_pipefail(graph, st.index)

    for inst in st.instructions {
      match inst.kind {
        @ast.InstructionKind::Shell(args) => {
          let mut has_pf = false
          for a in args {
            if a == "pipefail" {
              has_pf = true
            }
          }
          shell_has_pipefail = has_pf
        }
        @ast.InstructionKind::Workdir(path) =>
          if !is_absolute_workdir(path) && !is_inst_ignored(inst, "MDL023") {
            out.push({
              rule_id: "MDL023",
              severity: @ast.Severity::Warning,
              category: @ast.Category::Reliability,
              span: inst.span,
              message: "`WORKDIR \{path}` uses a relative path.",
              suggestion: "Use an absolute path (e.g., `WORKDIR /app`) to prevent cascading path bugs.",
              fixable: false,
            })
          }
        @ast.InstructionKind::Cmd(form) => {
          cmd_count = cmd_count + 1
          if cmd_count > 1 && !is_inst_ignored(inst, "MDL024") {
            out.push({
              rule_id: "MDL024",
              severity: @ast.Severity::Warning,
              category: @ast.Category::Reliability,
              span: inst.span,
              message: "Multiple `CMD` instructions in stage \{st.index}; earlier `CMD` will be ignored.",
              suggestion: "Keep only one `CMD` instruction per build stage.",
              fixable: false,
            })
          }
          match form {
            @ast.CommandForm::Shell(_) =>
              if !is_inst_ignored(inst, "MDL026") {
                out.push({
                  rule_id: "MDL026",
                  severity: @ast.Severity::Warning,
                  category: @ast.Category::Reliability,
                  span: inst.span,
                  message: "`CMD` uses shell form, which wraps the process in `/bin/sh -c` and breaks SIGTERM forwarding.",
                  suggestion: "Use JSON exec form, e.g., `CMD [\"node\", \"server.js\"]`.",
                  fixable: true,
                })
              }
            @ast.CommandForm::Exec(_) => ()
          }
        }
        @ast.InstructionKind::Entrypoint(form) => {
          entrypoint_count = entrypoint_count + 1
          if entrypoint_count > 1 && !is_inst_ignored(inst, "MDL025") {
            out.push({
              rule_id: "MDL025",
              severity: @ast.Severity::Warning,
              category: @ast.Category::Reliability,
              span: inst.span,
              message: "Multiple `ENTRYPOINT` instructions in stage \{st.index}; earlier `ENTRYPOINT` will be ignored.",
              suggestion: "Keep only one `ENTRYPOINT` instruction per build stage.",
              fixable: false,
            })
          }
          match form {
            @ast.CommandForm::Shell(_) =>
              if !is_inst_ignored(inst, "MDL026") {
                out.push({
                  rule_id: "MDL026",
                  severity: @ast.Severity::Warning,
                  category: @ast.Category::Reliability,
                  span: inst.span,
                  message: "`ENTRYPOINT` uses shell form, which prevents PID 1 signal handling and ignores `CMD` arguments.",
                  suggestion: "Use JSON exec form, e.g., `ENTRYPOINT [\"/app/server\"]`.",
                  fixable: true,
                })
              }
            @ast.CommandForm::Exec(_) => ()
          }
        }
        @ast.InstructionKind::Run(_, form) => {
          let cmd = command_text(form)
          // MDL022: cd in RUN
          if has_cd_command(cmd) && !is_inst_ignored(inst, "MDL022") {
            out.push({
              rule_id: "MDL022",
              severity: @ast.Severity::Warning,
              category: @ast.Category::Reliability,
              span: inst.span,
              message: "Avoid `cd` inside `RUN`; directory changes do not persist across layers.",
              suggestion: "Use `WORKDIR /path` instead of `RUN cd /path && ...`.",
              fixable: false,
            })
          }
          // MDL027: Pipe without pipefail
          if has_single_pipe(cmd) &&
            !shell_has_pipefail &&
            !enables_pipefail_inline(cmd) &&
            !is_inst_ignored(inst, "MDL027") {
            out.push({
              rule_id: "MDL027",
              severity: @ast.Severity::Warning,
              category: @ast.Category::Reliability,
              span: inst.span,
              message: "Pipe `|` in `RUN` without `pipefail` masks upstream command failures.",
              suggestion: "Add `SHELL [\"/bin/bash\", \"-o\", \"pipefail\", \"-c\"]` or prefix the command with `set -o pipefail;`.",
              fixable: false,
            })
          }
          // MDL040: Avoid unstable `apt` CLI; prefer `apt-get`
          match detect_unstable_apt_cli(cmd) {
            Some(apt_cmd) =>
              if !is_inst_ignored(inst, "MDL040") {
                out.push({
                  rule_id: "MDL040",
                  severity: @ast.Severity::Warning,
                  category: @ast.Category::Reliability,
                  span: inst.span,
                  message: "`\{apt_cmd}` uses the unstable `apt` CLI interface inside a Dockerfile.",
                  suggestion: "Use `apt-get` instead of `apt` for stable scripted behavior.",
                  fixable: true,
                })
              }
            None => ()
          }
          // MDL033: apt-get install without -y/--yes
          if has_apt_install_without_yes(cmd) &&
            !is_inst_ignored(inst, "MDL033") {
            out.push({
              rule_id: "MDL033",
              severity: @ast.Severity::Warning,
              category: @ast.Category::Reliability,
              span: inst.span,
              message: "`apt-get install` without `-y` / `--yes` will fail or hang in non-interactive Docker builds.",
              suggestion: "Pass `-y` (e.g., `apt-get install -y --no-install-recommends ...`) for non-interactive installs.",
              fixable: true,
            })
          }
          // MDL036: Avoid system-wide package upgrades
          match detect_system_package_upgrade(cmd) {
            Some(upg_cmd) =>
              if !is_inst_ignored(inst, "MDL036") {
                out.push({
                  rule_id: "MDL036",
                  severity: @ast.Severity::Warning,
                  category: @ast.Category::Reliability,
                  span: inst.span,
                  message: "Avoid system-wide package upgrade (`\{upg_cmd}`) inside Dockerfiles.",
                  suggestion: "Pin and update the base image tag instead of running `\{upg_cmd}` in layers.",
                  fixable: false,
                })
              }
            None => ()
          }
          // MDL032: Unpinned package versions
          if !is_inst_ignored(inst, "MDL032") {
            let unpinned = find_unpinned_packages(cmd)
            if !unpinned.is_empty() {
              let sev = if strict_pinning {
                @ast.Severity::Warning
              } else {
                @ast.Severity::Style
              }
              let preview = if unpinned.length() <= 3 {
                join_strings(unpinned, ", ")
              } else {
                "\{unpinned[0]}, \{unpinned[1]}, \{unpinned[2]} (+\{unpinned.length() - 3} more)"
              }
              out.push({
                rule_id: "MDL032",
                severity: sev,
                category: @ast.Category::Reliability,
                span: inst.span,
                message: "Unpinned package version(s): \{preview}.",
                suggestion: "Pin explicit versions (`pkg=version` or `pkg==version`) for deterministic builds.",
                fixable: false,
              })
            }
          }
        }
        _ => ()
      }
    }
  }
}

///|
fn join_strings(items : Array[String], sep : String) -> String {
  let buf = StringBuilder()
  for i = 0; i < items.length(); i = i + 1 {
    if i > 0 {
      buf.write_string(sep)
    }
    buf.write_string(items[i])
  }
  buf.to_string()
}
