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
  u.contains("SIGNING_KEY") ||
  u.contains("AUTH_TOKEN") ||
  u.contains("ACCESS_TOKEN") ||
  u.contains("BEARER_TOKEN") ||
  u.contains("GITHUB_TOKEN") ||
  u.contains("SLACK_TOKEN") ||
  u.contains("DISCORD_TOKEN") ||
  u.contains("JWT_TOKEN") ||
  u.contains("STRIPE_KEY") ||
  u == "TOKEN" ||
  u == "GH_TOKEN" ||
  u == "GH_PAT" ||
  u == "NPM_TOKEN" ||
  u == "OPENAI_API_KEY"
}

///|
/// Check whether a literal value matches a high-confidence leaked credential format
/// regardless of the variable name (e.g., GitHub PAT, AWS AKIA key, private key PEM, or URI password).
fn looks_like_secret_literal(val : String) -> Bool {
  let t = @parser.trim_ws(val)
  if t == "" || t.has_prefix("$") {
    return false
  }
  if (
      t.has_prefix("ghp_") ||
      t.has_prefix("gho_") ||
      t.has_prefix("ghu_") ||
      t.has_prefix("ghs_") ||
      t.has_prefix("github_pat_")
    ) &&
    t.length() >= 20 {
    return true
  }
  if (
      t.has_prefix("sk-live-") ||
      t.has_prefix("sk_live_") ||
      t.has_prefix("sk-proj-")
    ) &&
    t.length() >= 16 {
    return true
  }
  if t.contains("-----BEGIN ") && t.contains("PRIVATE KEY-----") {
    return true
  }
  // AWS Access Key ID: AKIA followed by 16 uppercase alphanumeric chars
  if t.has_prefix("AKIA") && t.length() == 20 {
    let chars = t.to_array()
    let mut valid_aws = true
    for i = 4; i < 20; i = i + 1 {
      let c = chars[i]
      if !((c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9')) {
        valid_aws = false
        break
      }
    }
    if valid_aws {
      return true
    }
  }
  // Connection URI with literal password: scheme://user:pass@host
  let lower = t.to_lower()
  let has_db_scheme = lower.has_prefix("postgres://") ||
    lower.has_prefix("postgresql://") ||
    lower.has_prefix("mysql://") ||
    lower.has_prefix("mongodb://") ||
    lower.has_prefix("mongodb+srv://") ||
    lower.has_prefix("redis://") ||
    lower.has_prefix("amqp://")
  if has_db_scheme {
    let chars = t.to_array()
    let n = chars.length()
    let mut sep_idx = -1
    for i = 0; i + 2 < n; i = i + 1 {
      if chars[i] == ':' && chars[i + 1] == '/' && chars[i + 2] == '/' {
        sep_idx = i + 3
        break
      }
    }
    if sep_idx >= 0 {
      let mut at_idx = -1
      let mut colon_idx = -1
      for i = sep_idx; i < n; i = i + 1 {
        if chars[i] == '/' {
          break
        }
        if chars[i] == '@' {
          at_idx = i
          break
        }
        if chars[i] == ':' && colon_idx < 0 {
          colon_idx = i
        }
      }
      if at_idx > 0 && colon_idx >= sep_idx && colon_idx + 1 < at_idx {
        let pbuf = StringBuilder()
        for i = colon_idx + 1; i < at_idx; i = i + 1 {
          pbuf.write_char(chars[i])
        }
        let pass = pbuf.to_string()
        if is_hardcoded_secret_value(pass) {
          return true
        }
      }
    }
  }
  false
}

///|
/// Check whether a COPY/ADD local source path points to a sensitive file that should not enter image layers.
fn is_sensitive_copy_source(src : String) -> Bool {
  let raw = @parser.trim_ws(src)
  if raw == "" || raw == "." || raw == "./" || raw.has_prefix("$") {
    return false
  }
  // Strip trailing slashes and normalize backslashes
  let norm_buf = StringBuilder()
  for c in raw {
    if c == '\\' {
      norm_buf.write_char('/')
    } else {
      norm_buf.write_char(c)
    }
  }
  let mut norm = norm_buf.to_string()
  while norm.length() > 1 && norm.has_suffix("/") {
    let chars = norm.to_array()
    let sb = StringBuilder()
    for i = 0; i < chars.length() - 1; i = i + 1 {
      sb.write_char(chars[i])
    }
    norm = sb.to_string()
  }
  let segments = split_char(norm, '/')
  for seg in segments {
    let l = seg.to_lower()
    if l == ".git" {
      return true
    }
  }
  let base = segments[segments.length() - 1].to_lower()
  if base == "" ||
    base == ".env.example" ||
    base == ".env.sample" ||
    base == ".env.template" ||
    base == ".env.dist" ||
    base == ".env.defaults" ||
    base.has_suffix(".pub") ||
    base.has_suffix(".crt") ||
    base.has_suffix(".cer") {
    return false
  }
  if base == ".env" ||
    base.has_prefix(".env.") ||
    base == "id_rsa" ||
    base == "id_ed25519" ||
    base == "id_ecdsa" ||
    base == "id_dsa" ||
    base == ".npmrc" ||
    base == ".netrc" ||
    base == ".pypirc" ||
    base == ".dockercfg" ||
    base == "credentials.json" ||
    base == "service-account.json" ||
    base == "secrets.yaml" ||
    base == "secrets.yml" ||
    base == "secrets.json" ||
    base.has_suffix(".pem") ||
    base.has_suffix(".key") ||
    base.has_suffix(".p12") ||
    base.has_suffix(".pfx") ||
    base.has_suffix(".jks") ||
    base.has_suffix(".kdbx") {
    return true
  }
  false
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
                if (is_sensitive_key(kv.key) && is_hardcoded_secret_value(v)) ||
                  looks_like_secret_literal(v) {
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
                if (is_sensitive_key(kv.key) && is_hardcoded_secret_value(v)) ||
                  looks_like_secret_literal(v) {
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
      @ast.InstructionKind::Copy(spec) =>
        if spec.from_stage is None &&
          !spec.is_heredoc &&
          !is_inst_ignored(inst, "MDL035") {
          for src in spec.sources {
            if is_sensitive_copy_source(src) {
              out.push({
                rule_id: "MDL035",
                severity: @ast.Severity::Error,
                category: @ast.Category::Security,
                span: inst.span,
                message: "Copying sensitive file `\{src}` embeds secrets or repository metadata into image layers.",
                suggestion: "Exclude `\{src}` via `.dockerignore` and pass build-time secrets with `RUN --mount=type=secret`.",
                fixable: false,
              })
            }
          }
        }
      @ast.InstructionKind::Add(spec) => {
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
        if spec.from_stage is None &&
          !spec.is_heredoc &&
          !is_inst_ignored(inst, "MDL035") {
          for src in spec.sources {
            if !is_remote_url(src) && is_sensitive_copy_source(src) {
              out.push({
                rule_id: "MDL035",
                severity: @ast.Severity::Error,
                category: @ast.Category::Security,
                span: inst.span,
                message: "Copying sensitive file `\{src}` via `ADD` embeds secrets or repository metadata into image layers.",
                suggestion: "Exclude `\{src}` via `.dockerignore` and pass build-time secrets with `RUN --mount=type=secret`.",
                fixable: false,
              })
            }
          }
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
        // MDL005: sudo (only in executable command position, not inside echo/apt-get args)
        if !is_inst_ignored(inst, "MDL005") && invokes_command(cmd, "sudo") {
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

  // Stage-level checks on the active target runtime stage (MDL001 & MDL007),
  // walking the `FROM <parent>` inheritance chain so inherited USER/HEALTHCHECK do not false-positive.
  if !graph.stages.is_empty() {
    let target_idx = match graph.target_stage {
      Some(t) => t
      None => graph.stages.length() - 1
    }
    let final_stage = graph.stages[target_idx]
    let chain = stage_inheritance_chain(graph, target_idx)
    let root_from_spec = if !chain.is_empty() {
      chain[0].from_spec
    } else {
      final_stage.from_spec
    }
    // Find the FROM instruction object for inline ignores on the active target stage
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

    // MDL001: Effective USER in target stage (including inherited parent stages) must be non-root
    let mut last_user : (String, @ast.Instruction)? = None
    let mut has_healthcheck = false
    for st in chain {
      for inst in st.instructions {
        match inst.kind {
          @ast.InstructionKind::User(u) => last_user = Some((u, inst))
          @ast.InstructionKind::Healthcheck(_) => has_healthcheck = true
          _ => ()
        }
      }
    }

    if !is_scratch_or_nonroot_base(root_from_spec) {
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

      // MDL007: Missing HEALTHCHECK in target stage (skip scratch/distroless without shell)
      let is_distroless = root_from_spec.image.to_lower().contains("distroless")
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
