///|
/// Check whether an image is a distroless/scratch base that intentionally has no shell or built-in nonroot user.
fn is_scratch_or_nonroot_base(spec : @ast.FromSpec) -> Bool {
  let img_lower = spec.image.to_lower()
  if img_lower == "scratch" {
    return true
  }
  match spec.tag {
    Some(t) => t.to_lower().contains("nonroot")
    None => false
  }
}

///|
/// Check whether a USER value specifies root (`root`, `0`, `root:...`, `0:...`).
fn is_root_user(user_str : String) -> Bool {
  let trimmed = @parser.trim_ws(user_str).to_lower()
  if trimmed == "" || trimmed == "root" || trimmed == "0" {
    return true
  }
  trimmed.has_prefix("root:") || trimmed.has_prefix("0:")
}

///|
/// Check whether a key name looks like a secret/credential variable.
fn is_sensitive_key(key : String) -> Bool {
  let u = key.to_upper()
  // Exclude safe path/file/flag/public/timeout suffixes
  if u.has_suffix("_FILE") ||
    u.has_suffix("_PATH") ||
    u.has_suffix("_ENABLED") ||
    u.has_suffix("_TTL") ||
    u.has_suffix("_TIMEOUT") ||
    u.has_prefix("PUBLIC_") {
    return false
  }
  u.contains("PASSWORD") ||
  u.contains("PASSWD") ||
  u.contains("SECRET") ||
  u.contains("API_KEY") ||
  u.contains("APIKEY") ||
  u.contains("ACCESS_KEY") ||
  u.contains("PRIVATE_KEY") ||
  u.contains("AUTH_TOKEN") ||
  u.contains("ACCESS_TOKEN") ||
  u.contains("BEARER_TOKEN") ||
  u == "TOKEN" ||
  u == "GH_TOKEN" ||
  u == "NPM_TOKEN" ||
  u == "OPENAI_API_KEY"
}

///|
/// Check whether a value looks like a non-empty hardcoded literal (not an env expansion or placeholder).
fn is_hardcoded_secret_value(val : String) -> Bool {
  let t = @parser.trim_ws(val)
  if t == "" || t == "\"\"" || t == "''" {
    return false
  }
  if t.has_prefix("$") {
    return false
  }
  let l = t.to_lower()
  if l == "changeme" ||
    l == "placeholder" ||
    l == "none" ||
    l == "null" ||
    l == "false" ||
    l == "true" {
    return false
  }
  true
}

///|
/// Check if a source path looks like a local archive that ADD legitimately extracts.
fn is_archive_path(src : String) -> Bool {
  let l = src.to_lower()
  l.has_suffix(".tar") ||
  l.has_suffix(".tar.gz") ||
  l.has_suffix(".tgz") ||
  l.has_suffix(".tar.bz2") ||
  l.has_suffix(".tbz2") ||
  l.has_suffix(".tar.xz") ||
  l.has_suffix(".txz") ||
  l.has_suffix(".tar.zst")
}

///|
/// Check if a source path is a remote URL.
fn is_remote_url(src : String) -> Bool {
  let l = src.to_lower()
  l.has_prefix("http://") || l.has_prefix("https://") || l.has_prefix("git@")
}

///|
/// Check if a RUN command pipes curl/wget output into a shell interpreter.
fn has_pipe_to_shell(cmd : String) -> Bool {
  let segments = split_shell_segments(cmd)
  for seg in segments {
    if !has_single_pipe(seg) {
      continue
    }
    let lower = seg.to_lower()
    let has_fetcher = lower.contains("curl ") ||
      lower.contains("wget ") ||
      lower.has_prefix("curl ") ||
      lower.has_prefix("wget ")
    if !has_fetcher {
      continue
    }
    let pipe_parts = split_by_single_pipe(seg)
    if pipe_parts.length() >= 2 {
      for i = 1; i < pipe_parts.length(); i = i + 1 {
        let rhs_tokens = @parser.split_shell_tokens(pipe_parts[i])
        if rhs_tokens.length() > 0 {
          let first = rhs_tokens[0].to_lower()
          let second = if rhs_tokens.length() > 1 {
            rhs_tokens[1].to_lower()
          } else {
            ""
          }
          if first == "sh" ||
            first == "bash" ||
            first == "zsh" ||
            first == "ash" ||
            first == "/bin/sh" ||
            first == "/bin/bash" ||
            (
              first == "sudo" &&
              (second == "sh" || second == "bash" || second == "zsh")
            ) {
            return true
          }
        }
      }
    }
  }
  false
}

///|
/// Split a segment by single `|` pipes outside quotes.
fn split_by_single_pipe(seg : String) -> Array[String] {
  let chars = seg.to_array()
  let n = chars.length()
  let parts : Array[String] = []
  let buf = StringBuilder()
  let mut quote : Char? = None
  let mut i = 0
  while i < n {
    let c = chars[i]
    match quote {
      Some(q) => {
        buf.write_char(c)
        if c == q {
          quote = None
        }
        i = i + 1
      }
      None =>
        if c == '"' || c == '\'' {
          quote = Some(c)
          buf.write_char(c)
          i = i + 1
        } else if c == '|' &&
          !(i > 0 && chars[i - 1] == '|') &&
          !(i + 1 < n && chars[i + 1] == '|') {
          parts.push(@parser.trim_ws(buf.to_string()))
          buf.reset()
          i = i + 1
        } else {
          buf.write_char(c)
          i = i + 1
        }
    }
  }
  let last = @parser.trim_ws(buf.to_string())
  if last != "" {
    parts.push(last)
  }
  parts
}

///|
/// Check if a command executes `chmod 777` / `chmod -R 777` / `chmod a+w` / `chmod o+w`.
fn has_world_writable_chmod(cmd : String) -> Bool {
  let segments = split_shell_segments(cmd)
  for seg in segments {
    let tokens = @parser.split_shell_tokens(seg)
    for i = 0; i < tokens.length(); i = i + 1 {
      if tokens[i] == "chmod" {
        for j = i + 1; j < tokens.length(); j = j + 1 {
          let tok = tokens[j]
          if tok.has_prefix("-") {
            continue
          }
          if tok == "777" ||
            tok == "0777" ||
            tok == "666" ||
            tok == "0666" ||
            tok.contains("a+w") ||
            tok.contains("o+w") ||
            tok.contains("a=rwx") {
            return true
          }
          break
        }
      }
    }
  }
  false
}

///|
/// Parse an EXPOSE token like `8080`, `8080/tcp`, `53/udp`, or `8000-8010/tcp`.
fn check_expose_token(tok : String) -> (Bool, String) {
  if tok.has_prefix("$") {
    return (true, "")
  }
  let parts = split_char(tok, '/')
  let port_part = parts[0]
  if parts.length() > 2 {
    return (false, "Invalid EXPOSE syntax `\{tok}`.")
  }
  if parts.length() == 2 {
    let proto = parts[1].to_lower()
    if proto != "tcp" && proto != "udp" {
      return (
        false,
        "Invalid protocol `\{parts[1]}` in EXPOSE `\{tok}` (expected `tcp` or `udp`).",
      )
    }
  }
  let range_parts = split_char(port_part, '-')
  for rp in range_parts {
    match parse_int_strict(rp) {
      None =>
        return (false, "Invalid port number `\{tok}` in EXPOSE instruction.")
      Some(p) => {
        if p < 1 || p > 65535 {
          return (
            false,
            "Port `\{p}` in EXPOSE `\{tok}` is outside the valid 1-65535 range.",
          )
        }
        if p == 22 || p == 23 || p == 3389 {
          return (
            false,
            "Exposing administrative port `\{p}` (`\{tok}`) increases container attack surface.",
          )
        }
      }
    }
  }
  (true, "")
}

///|
fn split_char(s : String, sep : Char) -> Array[String] {
  let out : Array[String] = []
  let buf = StringBuilder()
  for c in s {
    if c == sep {
      out.push(buf.to_string())
      buf.reset()
    } else {
      buf.write_char(c)
    }
  }
  out.push(buf.to_string())
  out
}

///|
fn parse_int_strict(s : String) -> Int32? {
  let chars = s.to_array()
  if chars.is_empty() {
    return None
  }
  let mut val = 0
  for c in chars {
    if c >= '0' && c <= '9' {
      val = val * 10 + (c.to_int() - '0'.to_int())
    } else {
      return None
    }
  }
  Some(val)
}

///|
/// Run all Security rules (MDL001-MDL009).
pub fn run_security_rules(
  df : @ast.Dockerfile,
  graph : @ast.StageGraph,
  out : Array[@ast.Diagnostic],
) -> Unit {
  // Collect declared stage aliases so `FROM <stage_alias>` is not flagged as untagged
  let stage_aliases : Map[String, Int32] = Map([])
  for st in graph.stages {
    match st.alias_name {
      Some(a) => stage_aliases.set(a.to_lower(), st.index)
      None => ()
    }
  }

  // Per-instruction checks
  let mut stage_idx = -1
  for inst in df.instructions {
    match inst.kind {
      @ast.InstructionKind::From(spec) => {
        stage_idx = stage_idx + 1
        // MDL008: Unpinned base image
        if !is_inst_ignored(inst, "MDL008") {
          let img_lower = spec.image.to_lower()
          let is_local_stage = match stage_aliases.get(img_lower) {
            Some(prev) => prev < stage_idx
            None => false
          }
          let is_var = spec.image.has_prefix("$")
          if img_lower != "scratch" && !is_local_stage && !is_var {
            match (spec.tag, spec.digest) {
              (None, None) =>
                out.push({
                  rule_id: "MDL008",
                  severity: @ast.Severity::Warning,
                  category: @ast.Category::Security,
                  span: inst.span,
                  message: "Base image `\{spec.image}` has no version tag or `@sha256` digest.",
                  suggestion: "Pin an explicit version tag or digest, e.g., `FROM \{spec.image}:<version>`.",
                  fixable: false,
                })
              (Some(t), None) =>
                if t.to_lower() == "latest" {
                  out.push({
                    rule_id: "MDL008",
                    severity: @ast.Severity::Warning,
                    category: @ast.Category::Security,
                    span: inst.span,
                    message: "Base image `\{spec.image}:latest` uses the mutable `:latest` tag.",
                    suggestion: "Pin an explicit release tag or immutable `@sha256:...` digest for reproducible builds.",
                    fixable: false,
                  })
                }
              _ => ()
            }
          }
        }
      }
      @ast.InstructionKind::Env(kvs, _) =>
        if !is_inst_ignored(inst, "MDL002") {
          for kv in kvs {
            match kv.value {
              Some(v) =>
                if is_sensitive_key(kv.key) && is_hardcoded_secret_value(v) {
                  out.push({
                    rule_id: "MDL002",
                    severity: @ast.Severity::Error,
                    category: @ast.Category::Security,
                    span: inst.span,
                    message: "Possible hardcoded secret in `ENV \{kv.key}` — persisted permanently in image layers.",
                    suggestion: "Inject secrets at runtime via container orchestration or use `RUN --mount=type=secret` during build.",
                    fixable: false,
                  })
                }
              None => ()
            }
          }
        }
      @ast.InstructionKind::Arg(kvs) =>
        if !is_inst_ignored(inst, "MDL002") {
          for kv in kvs {
            match kv.value {
              Some(v) =>
                if is_sensitive_key(kv.key) && is_hardcoded_secret_value(v) {
                  out.push({
                    rule_id: "MDL002",
                    severity: @ast.Severity::Error,
                    category: @ast.Category::Security,
                    span: inst.span,
                    message: "Possible hardcoded secret default in `ARG \{kv.key}` — visible in `docker history`.",
                    suggestion: "Do not hardcode credentials in ARG defaults; use BuildKit `--mount=type=secret`.",
                    fixable: false,
                  })
                }
              None => ()
            }
          }
        }
      @ast.InstructionKind::Add(spec) =>
        if !is_inst_ignored(inst, "MDL003") {
          let mut has_url = false
          let mut all_local_archives = !spec.sources.is_empty()
          for src in spec.sources {
            if is_remote_url(src) {
              has_url = true
              all_local_archives = false
            } else if !is_archive_path(src) {
              all_local_archives = false
            }
          }
          if has_url {
            out.push({
              rule_id: "MDL003",
              severity: @ast.Severity::Warning,
              category: @ast.Category::Security,
              span: inst.span,
              message: "Using `ADD` with a remote URL skips checksum verification and prevents layer caching control.",
              suggestion: "Download remote files via `RUN curl -fsSL ... && sha256sum -c` instead of `ADD`.",
              fixable: false,
            })
          } else if !all_local_archives {
            out.push({
              rule_id: "MDL003",
              severity: @ast.Severity::Warning,
              category: @ast.Category::Security,
              span: inst.span,
              message: "Use `COPY` instead of `ADD` for copying local files and directories.",
              suggestion: "Replace `ADD` with `COPY` unless automatic local tar extraction is intentionally required.",
              fixable: true,
            })
          }
        }
      @ast.InstructionKind::Run(_, form) => {
        let cmd = command_text(form)
        // MDL004: curl|sh / wget|bash
        if !is_inst_ignored(inst, "MDL004") && has_pipe_to_shell(cmd) {
          out.push({
            rule_id: "MDL004",
            severity: @ast.Severity::Error,
            category: @ast.Category::Security,
            span: inst.span,
            message: "Piping `curl`/`wget` directly into a shell (`| sh` / `| bash`) executes unverified remote code.",
            suggestion: "Download the script, verify its SHA-256 checksum, then execute it explicitly.",
            fixable: false,
          })
        }
        // MDL005: sudo
        if !is_inst_ignored(inst, "MDL005") && contains_word(cmd, "sudo") {
          out.push({
            rule_id: "MDL005",
            severity: @ast.Severity::Error,
            category: @ast.Category::Security,
            span: inst.span,
            message: "Avoid using `sudo` inside Dockerfiles; it can behave unpredictably without a TTY.",
            suggestion: "Use `USER root` temporarily before privileged setup, then switch back to a non-root `USER`.",
            fixable: false,
          })
        }
        // MDL006: chmod 777
        if !is_inst_ignored(inst, "MDL006") && has_world_writable_chmod(cmd) {
          out.push({
            rule_id: "MDL006",
            severity: @ast.Severity::Error,
            category: @ast.Category::Security,
            span: inst.span,
            message: "World-writable permission detected (`chmod 777` / `a+w` / `o+w`).",
            suggestion: "Use least-privilege permissions (e.g., `chmod 755` or `644`) and `COPY --chown`.",
            fixable: false,
          })
        }
      }
      @ast.InstructionKind::Expose(ports) =>
        if !is_inst_ignored(inst, "MDL009") {
          for p in ports {
            let (ok, msg) = check_expose_token(p)
            if !ok {
              out.push({
                rule_id: "MDL009",
                severity: @ast.Severity::Warning,
                category: @ast.Category::Security,
                span: inst.span,
                message: msg,
                suggestion: "Expose only required application ports (1-65535) and avoid SSH/Telnet/RDP inside containers.",
                fixable: false,
              })
            }
          }
        }
      _ => ()
    }
  }

  // Stage-level checks on the final runtime stage (MDL001 & MDL007)
  if !graph.stages.is_empty() {
    let final_stage = graph.stages[graph.stages.length() - 1]
    // Find the FROM instruction object for inline ignores on the final stage
    let mut final_from_inst : @ast.Instruction? = None
    let mut seen_from = 0
    for inst in df.instructions {
      match inst.kind {
        @ast.InstructionKind::From(_) => {
          if seen_from == final_stage.index {
            final_from_inst = Some(inst)
          }
          seen_from = seen_from + 1
        }
        _ => ()
      }
    }
    let from_ignores_mdl001 = match final_from_inst {
      Some(fi) => is_inst_ignored(fi, "MDL001")
      None => false
    }
    let from_ignores_mdl007 = match final_from_inst {
      Some(fi) => is_inst_ignored(fi, "MDL007")
      None => false
    }

    // MDL001: Last USER in final stage must be non-root (unless scratch or :nonroot distroless)
    let mut last_user : (String, @ast.Instruction)? = None
    let mut has_healthcheck = false
    for inst in final_stage.instructions {
      match inst.kind {
        @ast.InstructionKind::User(u) => last_user = Some((u, inst))
        @ast.InstructionKind::Healthcheck(_) => has_healthcheck = true
        _ => ()
      }
    }

    if !is_scratch_or_nonroot_base(final_stage.from_spec) {
      match last_user {
        None =>
          if !from_ignores_mdl001 {
            out.push({
              rule_id: "MDL001",
              severity: @ast.Severity::Warning,
              category: @ast.Category::Security,
              span: final_stage.span,
              message: "Final stage has no `USER` instruction and will run as `root` by default.",
              suggestion: "Create and switch to a non-root user before the end of the final stage (e.g., `USER appuser` or `USER 10001`).",
              fixable: false,
            })
          }
        Some((u, u_inst)) =>
          if is_root_user(u) &&
            !from_ignores_mdl001 &&
            !is_inst_ignored(u_inst, "MDL001") {
            out.push({
              rule_id: "MDL001",
              severity: @ast.Severity::Warning,
              category: @ast.Category::Security,
              span: u_inst.span,
              message: "Final stage ends with `USER \{u}`, running the container as `root`.",
              suggestion: "Switch back to a dedicated non-root user before `CMD`/`ENTRYPOINT`.",
              fixable: false,
            })
          }
      }

      // MDL007: Missing HEALTHCHECK in final stage (skip scratch/distroless without shell)
      let is_distroless = final_stage.from_spec.image
        .to_lower()
        .contains("distroless")
      if !has_healthcheck && !from_ignores_mdl007 && !is_distroless {
        out.push({
          rule_id: "MDL007",
          severity: @ast.Severity::Info,
          category: @ast.Category::Security,
          span: final_stage.span,
          message: "Final stage does not define a `HEALTHCHECK` instruction.",
          suggestion: "Add a `HEALTHCHECK` (e.g., `HEALTHCHECK --interval=30s --timeout=3s CMD curl -f http://localhost:8080/health || exit 1`) or `HEALTHCHECK NONE` if managed externally.",
          fixable: false,
        })
      }
    }
  }
}
