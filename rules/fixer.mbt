///|
/// Record of a single safe auto-fix applied to a Dockerfile line.
#derive(Eq, Debug)
pub(all) struct AppliedFix {
  rule_id : String
  line : Int32
  description : String
}

///|
/// Result of running the safe auto-fixer on a Dockerfile.
#derive(Eq, Debug)
pub(all) struct FixResult {
  fixed_source : String
  applied : Array[AppliedFix]
}

///|
/// Check whether a shell string contains unquoted shell metacharacters that prevent safe conversion to JSON exec form.
fn has_shell_meta(s : String) -> Bool {
  let chars = s.to_array()
  let mut quote : Char? = None
  for c in chars {
    match quote {
      Some(q) =>
        if c == q {
          quote = None
        } else if q == '"' && (c == '$' || c == '`') {
          return true
        }
      None =>
        if c == '"' || c == '\'' {
          quote = Some(c)
        } else if c == '|' ||
          c == '&' ||
          c == ';' ||
          c == '$' ||
          c == '>' ||
          c == '<' ||
          c == '`' ||
          c == '*' ||
          c == '?' ||
          c == '~' {
          return true
        }
    }
  }
  false
}

///|
/// Escape a string for JSON double-quoted format.
fn escape_json_str(s : String) -> String {
  let buf = StringBuilder()
  for c in s {
    match c {
      '"' => buf.write_string("\\\"")
      '\\' => buf.write_string("\\\\")
      '\n' => buf.write_string("\\n")
      '\r' => buf.write_string("\\r")
      '\t' => buf.write_string("\\t")
      _ => buf.write_char(c)
    }
  }
  buf.to_string()
}

///|
/// Format an array of command tokens as a JSON exec array string.
fn format_exec_json(tokens : Array[String]) -> String {
  let buf = StringBuilder()
  buf.write_char('[')
  for i = 0; i < tokens.length(); i = i + 1 {
    if i > 0 {
      buf.write_string(", ")
    }
    buf.write_char('"')
    buf.write_string(escape_json_str(tokens[i]))
    buf.write_char('"')
  }
  buf.write_char(']')
  buf.to_string()
}

///|
/// Replace the first occurrence of `needle` in `haystack` with `replacement`.
fn replace_first(
  haystack : String,
  needle : String,
  replacement : String,
) -> String? {
  let h = haystack.to_array()
  let n = needle.to_array()
  if n.is_empty() || h.length() < n.length() {
    return None
  }
  for i = 0; i <= h.length() - n.length(); i = i + 1 {
    let mut matched = true
    for j = 0; j < n.length(); j = j + 1 {
      if h[i + j] != n[j] {
        matched = false
        break
      }
    }
    if matched {
      let buf = StringBuilder()
      for k = 0; k < i; k = k + 1 {
        buf.write_char(h[k])
      }
      buf.write_string(replacement)
      for k = i + n.length(); k < h.length(); k = k + 1 {
        buf.write_char(h[k])
      }
      return Some(buf.to_string())
    }
  }
  None
}

///|
/// Extract leading indentation of a line.
fn leading_indent(line : String) -> String {
  let buf = StringBuilder()
  for c in line {
    if c == ' ' || c == '\t' {
      buf.write_char(c)
    } else {
      break
    }
  }
  buf.to_string()
}

///|
/// Replace the first case-insensitive occurrence of `needle` in `haystack`.
fn replace_first_ci(
  haystack : String,
  needle : String,
  replacement : String,
) -> String? {
  let h = haystack.to_array()
  let hl = haystack.to_lower().to_array()
  let nl = needle.to_lower().to_array()
  if nl.is_empty() || hl.length() < nl.length() || hl.length() != h.length() {
    return replace_first(haystack, needle, replacement)
  }
  for i = 0; i <= hl.length() - nl.length(); i = i + 1 {
    let mut matched = true
    for j = 0; j < nl.length(); j = j + 1 {
      if hl[i + j] != nl[j] {
        matched = false
        break
      }
    }
    if matched {
      let buf = StringBuilder()
      for k = 0; k < i; k = k + 1 {
        buf.write_char(h[k])
      }
      buf.write_string(replacement)
      for k = i + nl.length(); k < h.length(); k = k + 1 {
        buf.write_char(h[k])
      }
      return Some(buf.to_string())
    }
  }
  None
}

///|
/// Trim trailing ASCII spaces and tabs from a single line.
fn trim_trailing_spaces(line : String) -> String {
  let chars = line.to_array()
  let mut end = chars.length()
  while end > 0 && (chars[end - 1] == ' ' || chars[end - 1] == '\t') {
    end = end - 1
  }
  let buf = StringBuilder()
  for i = 0; i < end; i = i + 1 {
    buf.write_char(chars[i])
  }
  buf.to_string()
}

///|
/// Apply safe, deterministic auto-fixes to a parsed Dockerfile.
/// Handles 12 safe rules: MDL031 (keyword casing), MDL028 (MAINTAINER -> LABEL), MDL029 (ENV k v -> ENV k=v),
/// MDL003 (local non-archive ADD -> COPY), MDL014 (apk add --no-cache), MDL015 (pip --no-cache-dir),
/// MDL040 (apt -> apt-get), MDL033 (apt-get install -y), MDL012 (apt-get --no-install-recommends),
/// MDL013 (append rm -rf /var/lib/apt/lists/*), MDL026 (simple shell CMD/ENTRYPOINT -> Exec form),
/// and MDL030 (multi-source COPY dest trailing `/`).
pub fn autofix(df : @ast.Dockerfile) -> FixResult {
  let out_lines : Array[String] = []
  for l in df.lines {
    out_lines.push(l)
  }
  let applied : Array[AppliedFix] = []
  let graph = @graph.analyze(df)
  let mut cur_stage_idx = -1
  let mut pip_no_cache_env = false

  for inst in df.instructions {
    let idx = inst.span.start_line - 1
    if idx < 0 || idx >= out_lines.length() {
      continue
    }
    let is_single_line = inst.span.start_line == inst.span.end_line

    // Track stage boundaries and inherited/local ENV PIP_NO_CACHE_DIR so autofix matches lint rules
    match inst.kind {
      @ast.InstructionKind::From(_) => {
        cur_stage_idx = cur_stage_idx + 1
        pip_no_cache_env = inherited_pip_no_cache_env(graph, cur_stage_idx)
      }
      @ast.InstructionKind::Env(kvs, _) =>
        for kv in kvs {
          if kv.key.to_upper() == "PIP_NO_CACHE_DIR" {
            match kv.value {
              Some(v) =>
                pip_no_cache_env = v == "1" ||
                  v.to_lower() == "true" ||
                  v.to_lower() == "on"
              None => ()
            }
          }
        }
      _ => ()
    }

    // 1. MDL031: Uppercase instruction keyword
    if inst.raw_keyword != inst.keyword && !is_inst_ignored(inst, "MDL031") {
      match replace_first(out_lines[idx], inst.raw_keyword, inst.keyword) {
        Some(updated) => {
          out_lines[idx] = updated
          applied.push({
            rule_id: "MDL031",
            line: inst.span.start_line,
            description: "Uppercased instruction `\{inst.raw_keyword}` -> `\{inst.keyword}`",
          })
        }
        None => ()
      }
    }

    // 2. Instruction-specific safe transforms
    match inst.kind {
      @ast.InstructionKind::Maintainer(author) =>
        if is_single_line && !is_inst_ignored(inst, "MDL028") {
          let indent = leading_indent(out_lines[idx])
          let cleaned = escape_json_str(author)
          out_lines[idx] = "\{indent}LABEL org.opencontainers.image.authors=\"\{cleaned}\""
          applied.push({
            rule_id: "MDL028",
            line: inst.span.start_line,
            description: "Replaced deprecated `MAINTAINER` with OCI `LABEL org.opencontainers.image.authors`",
          })
        }
      @ast.InstructionKind::Env(kvs, is_legacy) =>
        if is_legacy &&
          is_single_line &&
          kvs.length() == 1 &&
          !is_inst_ignored(inst, "MDL029") {
          let indent = leading_indent(out_lines[idx])
          let key = kvs[0].key
          let val = match kvs[0].value {
            Some(v) => v
            None => ""
          }
          let formatted_val = if val.contains(" ") || val.contains("\t") {
            "\"\{escape_json_str(val)}\""
          } else {
            val
          }
          out_lines[idx] = "\{indent}ENV \{key}=\{formatted_val}"
          applied.push({
            rule_id: "MDL029",
            line: inst.span.start_line,
            description: "Converted legacy `ENV \{key} ...` to `ENV \{key}=...`",
          })
        }
      @ast.InstructionKind::Add(spec) =>
        if !is_inst_ignored(inst, "MDL003") {
          let mut can_convert = !spec.sources.is_empty()
          for src in spec.sources {
            if is_remote_url(src) || is_archive_path(src) {
              can_convert = false
            }
          }
          if can_convert {
            match replace_first_ci(out_lines[idx], "ADD", "COPY") {
              Some(updated) => {
                out_lines[idx] = updated
                applied.push({
                  rule_id: "MDL003",
                  line: inst.span.start_line,
                  description: "Replaced local `ADD` with `COPY`",
                })
              }
              None => ()
            }
          }
        }
      @ast.InstructionKind::Copy(spec) =>
        if is_single_line &&
          !spec.is_heredoc &&
          spec.sources.length() > 1 &&
          spec.dest != "" &&
          !spec.dest.has_suffix("/") &&
          !is_inst_ignored(inst, "MDL030") {
          let line = trim_trailing_spaces(out_lines[idx])
          if line.has_suffix(spec.dest) {
            out_lines[idx] = "\{line}/"
            applied.push({
              rule_id: "MDL030",
              line: inst.span.start_line,
              description: "Appended trailing `/` to multi-source `COPY` destination `\{spec.dest}`",
            })
          }
        }
      @ast.InstructionKind::Cmd(@ast.CommandForm::Shell(cmd)) =>
        if is_single_line &&
          !has_shell_meta(cmd) &&
          !is_inst_ignored(inst, "MDL026") {
          let tokens = @parser.split_shell_tokens(cmd)
          if !tokens.is_empty() {
            let indent = leading_indent(out_lines[idx])
            out_lines[idx] = "\{indent}CMD \{format_exec_json(tokens)}"
            applied.push({
              rule_id: "MDL026",
              line: inst.span.start_line,
              description: "Converted shell-form `CMD` to JSON exec form",
            })
          }
        }
      @ast.InstructionKind::Entrypoint(@ast.CommandForm::Shell(cmd)) =>
        if is_single_line &&
          !has_shell_meta(cmd) &&
          !is_inst_ignored(inst, "MDL026") {
          let tokens = @parser.split_shell_tokens(cmd)
          if !tokens.is_empty() {
            let indent = leading_indent(out_lines[idx])
            out_lines[idx] = "\{indent}ENTRYPOINT \{format_exec_json(tokens)}"
            applied.push({
              rule_id: "MDL026",
              line: inst.span.start_line,
              description: "Converted shell-form `ENTRYPOINT` to JSON exec form",
            })
          }
        }
      @ast.InstructionKind::Run(flags, form) => {
        let cmd = command_text(form)
        let uses_cache = has_cache_mount(flags)
        // Scan lines inside this RUN span to patch apk/pip/apt-get flags safely
        for ln_i = inst.span.start_line - 1
            ln_i <= inst.span.end_line - 1
            ln_i = ln_i + 1 {
          if ln_i < 0 || ln_i >= out_lines.length() {
            continue
          }
          if @parser.trim_ws(out_lines[ln_i]).has_prefix("#") {
            continue
          }
          // MDL014: apk add -> apk add --no-cache
          if !uses_cache &&
            has_apk_add_without_no_cache(cmd) &&
            !is_inst_ignored(inst, "MDL014") &&
            !out_lines[ln_i].contains("--no-cache") {
            let apk_patched = if out_lines[ln_i].contains("apk add ") {
              replace_first(out_lines[ln_i], "apk add ", "apk add --no-cache ")
            } else if out_lines[ln_i].contains("apk add\\") {
              replace_first(
                out_lines[ln_i],
                "apk add\\",
                "apk add --no-cache \\",
              )
            } else {
              None
            }
            match apk_patched {
              Some(updated) => {
                out_lines[ln_i] = updated
                applied.push({
                  rule_id: "MDL014",
                  line: ln_i + 1,
                  description: "Added `--no-cache` to `apk add`",
                })
              }
              None => ()
            }
          }
          // MDL015: pip install / pip3 install -> add --no-cache-dir (respecting ENV PIP_NO_CACHE_DIR=1)
          if !uses_cache &&
            !pip_no_cache_env &&
            has_pip_install_without_no_cache(cmd) &&
            !is_inst_ignored(inst, "MDL015") &&
            !out_lines[ln_i].contains("--no-cache-dir") {
            if out_lines[ln_i].contains("pip3 install ") {
              match
                replace_first(
                  out_lines[ln_i],
                  "pip3 install ",
                  "pip3 install --no-cache-dir ",
                ) {
                Some(updated) => {
                  out_lines[ln_i] = updated
                  applied.push({
                    rule_id: "MDL015",
                    line: ln_i + 1,
                    description: "Added `--no-cache-dir` to `pip3 install`",
                  })
                }
                None => ()
              }
            } else if out_lines[ln_i].contains("pip install ") {
              match
                replace_first(
                  out_lines[ln_i],
                  "pip install ",
                  "pip install --no-cache-dir ",
                ) {
                Some(updated) => {
                  out_lines[ln_i] = updated
                  applied.push({
                    rule_id: "MDL015",
                    line: ln_i + 1,
                    description: "Added `--no-cache-dir` to `pip install`",
                  })
                }
                None => ()
              }
            }
          }
          // MDL040: apt <subcmd> -> apt-get <subcmd> (before MDL033/MDL012 so chained fixes work in one pass)
          if detect_unstable_apt_cli(cmd) is Some(_) &&
            !is_inst_ignored(inst, "MDL040") {
            let subcmds = [
              "update", "install", "remove", "purge", "upgrade", "dist-upgrade",
              "full-upgrade",
            ]
            for sub in subcmds {
              let needle = "apt \{sub}"
              let repl = "apt-get \{sub}"
              if out_lines[ln_i].contains(needle) &&
                !out_lines[ln_i].contains("apt-get \{sub}") {
                match replace_first(out_lines[ln_i], needle, repl) {
                  Some(updated) => {
                    out_lines[ln_i] = updated
                    applied.push({
                      rule_id: "MDL040",
                      line: ln_i + 1,
                      description: "Replaced `\{needle}` with stable `\{repl}`",
                    })
                  }
                  None => ()
                }
              }
            }
          }
          // MDL033: apt-get install -> add -y (before MDL012 for deterministic flag ordering)
          if has_apt_install_without_yes(cmd) &&
            !is_inst_ignored(inst, "MDL033") {
            let apt_y_patched = if out_lines[ln_i].contains("apt-get install ") {
              replace_first(
                out_lines[ln_i],
                "apt-get install ",
                "apt-get install -y ",
              )
            } else if out_lines[ln_i].contains("apt install ") {
              replace_first(out_lines[ln_i], "apt install ", "apt install -y ")
            } else {
              None
            }
            match apt_y_patched {
              Some(updated) => {
                out_lines[ln_i] = updated
                applied.push({
                  rule_id: "MDL033",
                  line: ln_i + 1,
                  description: "Added `-y` to `apt-get install` for non-interactive builds",
                })
              }
              None => ()
            }
          }
          // MDL012: apt-get install -> add --no-install-recommends
          if has_apt_install(cmd) &&
            !cmd.contains("--no-install-recommends") &&
            !is_inst_ignored(inst, "MDL012") &&
            !out_lines[ln_i].contains("--no-install-recommends") {
            let apt_rec_patched = if out_lines[ln_i].contains(
                "apt-get install -y ",
              ) {
              replace_first(
                out_lines[ln_i],
                "apt-get install -y ",
                "apt-get install -y --no-install-recommends ",
              )
            } else if out_lines[ln_i].contains("apt-get -y install ") {
              replace_first(
                out_lines[ln_i],
                "apt-get -y install ",
                "apt-get -y install --no-install-recommends ",
              )
            } else if out_lines[ln_i].contains("apt-get install ") {
              replace_first(
                out_lines[ln_i],
                "apt-get install ",
                "apt-get install --no-install-recommends ",
              )
            } else if out_lines[ln_i].contains("apt install -y ") {
              replace_first(
                out_lines[ln_i],
                "apt install -y ",
                "apt install -y --no-install-recommends ",
              )
            } else if out_lines[ln_i].contains("apt install ") {
              replace_first(
                out_lines[ln_i],
                "apt install ",
                "apt install --no-install-recommends ",
              )
            } else {
              None
            }
            match apt_rec_patched {
              Some(updated) => {
                out_lines[ln_i] = updated
                applied.push({
                  rule_id: "MDL012",
                  line: ln_i + 1,
                  description: "Added `--no-install-recommends` to `apt-get install`",
                })
              }
              None => ()
            }
          }
        }
        // MDL013: Append `&& rm -rf /var/lib/apt/lists/*` on single-line shell apt-get install without cache mount
        if is_single_line &&
          !uses_cache &&
          has_apt_install(cmd) &&
          !cmd.contains("/var/lib/apt/lists") &&
          !cmd.contains("<<") &&
          form is @ast.CommandForm::Shell(_) &&
          !is_inst_ignored(inst, "MDL013") {
          let trimmed_line = trim_trailing_spaces(out_lines[idx])
          if !trimmed_line.contains("/var/lib/apt/lists") {
            out_lines[idx] = "\{trimmed_line} && rm -rf /var/lib/apt/lists/*"
            applied.push({
              rule_id: "MDL013",
              line: inst.span.start_line,
              description: "Appended `&& rm -rf /var/lib/apt/lists/*` to clean apt index lists",
            })
          }
        }
      }
      _ => ()
    }
  }

  let buf = StringBuilder()
  for i = 0; i < out_lines.length(); i = i + 1 {
    if i > 0 {
      buf.write_char('\n')
    }
    buf.write_string(out_lines[i])
  }
  { fixed_source: buf.to_string(), applied, }
}
