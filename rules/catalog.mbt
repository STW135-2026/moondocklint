///|
/// Return complete catalog metadata for all 40 built-in MoonDockLint rules.
pub fn all_rules() -> Array[@ast.RuleInfo] {
  [
    {
      id: "MDL001",
      title: "Final stage runs as root",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Security,
      fixable: false,
      hadolint_alias: Some("DL3002"),
      description: "Final runtime stage should switch to a non-root USER to reduce container privilege escalation risk.",
    },
    {
      id: "MDL002",
      title: "Possible hardcoded secret in ENV or ARG",
      severity: @ast.Severity::Error,
      category: @ast.Category::Security,
      fixable: false,
      hadolint_alias: None,
      description: "Avoid embedding secrets, passwords, API keys, or tokens in ENV/ARG instructions; use BuildKit secret mounts or runtime env injection.",
    },
    {
      id: "MDL003",
      title: "Prefer COPY over ADD",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Security,
      fixable: true,
      hadolint_alias: Some("DL3020"),
      description: "Use COPY for local files/directories and explicit curl/wget + checksum verification for remote assets instead of ADD.",
    },
    {
      id: "MDL004",
      title: "Piping remote script directly to shell",
      severity: @ast.Severity::Error,
      category: @ast.Category::Security,
      fixable: false,
      hadolint_alias: None,
      description: "Piping curl/wget directly into sh/bash executes unverified remote code during build.",
    },
    {
      id: "MDL005",
      title: "Avoid using sudo in RUN",
      severity: @ast.Severity::Error,
      category: @ast.Category::Security,
      fixable: false,
      hadolint_alias: Some("DL3004"),
      description: "Avoid sudo inside Dockerfiles; switch users explicitly with USER or gosu.",
    },
    {
      id: "MDL006",
      title: "Overly permissive chmod (777 / a+w / o+w)",
      severity: @ast.Severity::Error,
      category: @ast.Category::Security,
      fixable: false,
      hadolint_alias: None,
      description: "Granting world-writable permissions (chmod 777) weakens container filesystem isolation.",
    },
    {
      id: "MDL007",
      title: "Missing HEALTHCHECK in final stage",
      severity: @ast.Severity::Info,
      category: @ast.Category::Security,
      fixable: false,
      hadolint_alias: None,
      description: "Define a HEALTHCHECK instruction in the final runtime stage so orchestrators can verify container readiness.",
    },
    {
      id: "MDL008",
      title: "Unpinned base image version",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Security,
      fixable: false,
      hadolint_alias: Some("DL3007"),
      description: "Pin base images to an explicit version tag or immutable @sha256 digest rather than :latest or an untagged image.",
    },
    {
      id: "MDL009",
      title: "Risky or invalid EXPOSE port",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Security,
      fixable: false,
      hadolint_alias: Some("DL3011"),
      description: "Exposed ports must be valid TCP/UDP ports (1-65535) and avoid insecure administrative ports (22, 23, 3389).",
    },
    {
      id: "MDL010",
      title: "Layer cache busting before dependency install",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Performance,
      fixable: false,
      hadolint_alias: None,
      description: "Copying the entire build context (`COPY . .`) before installing dependencies invalidates the dependency cache on every source file change.",
    },
    {
      id: "MDL011",
      title: "Standalone apt-get update without install",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Performance,
      fixable: false,
      hadolint_alias: Some("DL3009"),
      description: "Always chain `apt-get update && apt-get install` in the same RUN layer to prevent stale cached package lists.",
    },
    {
      id: "MDL012",
      title: "apt-get install missing --no-install-recommends",
      severity: @ast.Severity::Info,
      category: @ast.Category::Performance,
      fixable: true,
      hadolint_alias: Some("DL3015"),
      description: "Pass `--no-install-recommends` to `apt-get install` to avoid pulling unnecessary recommended packages.",
    },
    {
      id: "MDL013",
      title: "apt-get install without cleaning apt lists",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Performance,
      fixable: true,
      hadolint_alias: Some("DL3009"),
      description: "Delete `/var/lib/apt/lists/*` in the same RUN layer after `apt-get install` to minimize image size.",
    },
    {
      id: "MDL014",
      title: "apk add without --no-cache",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Performance,
      fixable: true,
      hadolint_alias: Some("DL3019"),
      description: "Use `apk add --no-cache` on Alpine images to avoid persisting the apk package index cache in the layer.",
    },
    {
      id: "MDL015",
      title: "pip install without --no-cache-dir",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Performance,
      fixable: true,
      hadolint_alias: Some("DL3042"),
      description: "Pass `--no-cache-dir` to `pip install` (or use a BuildKit cache mount) to avoid storing wheel caches inside the image.",
    },
    {
      id: "MDL016",
      title: "Prefer npm ci over npm install",
      severity: @ast.Severity::Info,
      category: @ast.Category::Performance,
      fixable: false,
      hadolint_alias: None,
      description: "Use `npm ci` in Docker builds for deterministic lockfile installs and faster CI builds.",
    },
    {
      id: "MDL017",
      title: "Consecutive RUN instructions can be merged",
      severity: @ast.Severity::Info,
      category: @ast.Category::Performance,
      fixable: false,
      hadolint_alias: Some("DL3059"),
      description: "Multiple adjacent RUN instructions create extra image layers; combine related commands with `&&` when appropriate.",
    },
    {
      id: "MDL018",
      title: "yum/dnf install without clean all",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Performance,
      fixable: false,
      hadolint_alias: Some("DL3032"),
      description: "Run `yum clean all` or `dnf clean all` in the same RUN layer to remove cached RPM metadata.",
    },
    {
      id: "MDL019",
      title: "Unused build stage",
      severity: @ast.Severity::Warning,
      category: @ast.Category::MultiStage,
      fixable: false,
      hadolint_alias: None,
      description: "This build stage is not reachable from the final target stage via `COPY --from` or `FROM`.",
    },
    {
      id: "MDL020",
      title: "Duplicate build stage alias",
      severity: @ast.Severity::Error,
      category: @ast.Category::MultiStage,
      fixable: false,
      hadolint_alias: Some("DL3024"),
      description: "Stage aliases in `FROM ... AS <alias>` must be unique (case-insensitive).",
    },
    {
      id: "MDL021",
      title: "Invalid or forward stage reference in --from",
      severity: @ast.Severity::Error,
      category: @ast.Category::MultiStage,
      fixable: false,
      hadolint_alias: Some("DL3022"),
      description: "`COPY --from` must reference an earlier stage alias/index or a valid external image.",
    },
    {
      id: "MDL022",
      title: "Use WORKDIR instead of cd in RUN",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Reliability,
      fixable: false,
      hadolint_alias: Some("DL3003"),
      description: "Use WORKDIR to change directories rather than `cd ... && ...` inside RUN.",
    },
    {
      id: "MDL023",
      title: "Use absolute path in WORKDIR",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Reliability,
      fixable: false,
      hadolint_alias: Some("DL3000"),
      description: "WORKDIR should use an absolute path (starting with `/` or Windows drive / `$VAR`) for predictable directory state.",
    },
    {
      id: "MDL024",
      title: "Multiple CMD instructions in the same stage",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Reliability,
      fixable: false,
      hadolint_alias: Some("DL4003"),
      description: "Only the last CMD instruction in a build stage takes effect.",
    },
    {
      id: "MDL025",
      title: "Multiple ENTRYPOINT instructions in the same stage",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Reliability,
      fixable: false,
      hadolint_alias: Some("DL4004"),
      description: "Only the last ENTRYPOINT instruction in a build stage takes effect.",
    },
    {
      id: "MDL026",
      title: "Use JSON exec form for CMD and ENTRYPOINT",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Reliability,
      fixable: true,
      hadolint_alias: Some("DL3025"),
      description: "Shell form wraps commands in `/bin/sh -c`, preventing PID 1 from receiving SIGTERM signals cleanly.",
    },
    {
      id: "MDL027",
      title: "Pipe in RUN without pipefail",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Reliability,
      fixable: false,
      hadolint_alias: Some("DL4006"),
      description: "When using pipes (`|`) in RUN, enable `set -o pipefail` (or `SHELL [\"/bin/bash\", \"-o\", \"pipefail\", \"-c\"]`) so upstream failures are not silently ignored.",
    },
    {
      id: "MDL028",
      title: "Deprecated MAINTAINER instruction",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Style,
      fixable: true,
      hadolint_alias: Some("DL4000"),
      description: "MAINTAINER is deprecated; replace it with `LABEL org.opencontainers.image.authors=\"...\"`.",
    },
    {
      id: "MDL029",
      title: "Legacy ENV key value syntax",
      severity: @ast.Severity::Style,
      category: @ast.Category::Style,
      fixable: true,
      hadolint_alias: None,
      description: "Prefer `ENV KEY=VALUE` over legacy `ENV KEY VALUE` syntax.",
    },
    {
      id: "MDL030",
      title: "Multi-source COPY destination must end with `/`",
      severity: @ast.Severity::Error,
      category: @ast.Category::Reliability,
      fixable: true,
      hadolint_alias: Some("DL3021"),
      description: "When copying more than 1 source file, the destination path must end with `/` to denote a directory.",
    },
    {
      id: "MDL031",
      title: "Instruction keyword should be UPPERCASE",
      severity: @ast.Severity::Style,
      category: @ast.Category::Style,
      fixable: true,
      hadolint_alias: None,
      description: "Dockerfile convention uses UPPERCASE instruction keywords (e.g., `FROM`, `RUN`, `COPY`) for readability.",
    },
    {
      id: "MDL032",
      title: "Unpinned package version in apt-get/apk/pip",
      severity: @ast.Severity::Style,
      category: @ast.Category::Reliability,
      fixable: false,
      hadolint_alias: Some("DL3008"),
      description: "Pinning explicit package versions (`pkg=1.2.3` / `pkg==1.2.3`) improves build reproducibility.",
    },
    {
      id: "MDL033",
      title: "apt-get install missing -y/--yes flag",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Reliability,
      fixable: true,
      hadolint_alias: Some("DL3014"),
      description: "Pass `-y` (or `--yes`) to `apt-get install` so non-interactive Docker builds do not hang awaiting confirmation.",
    },
    {
      id: "MDL034",
      title: "Undefined ARG referenced in FROM",
      severity: @ast.Severity::Error,
      category: @ast.Category::MultiStage,
      fixable: false,
      hadolint_alias: None,
      description: "Variables expanded in `FROM` must be declared with a global `ARG` before the first `FROM` (except built-in BuildKit platform args).",
    },
    {
      id: "MDL035",
      title: "Copying sensitive file into image",
      severity: @ast.Severity::Error,
      category: @ast.Category::Security,
      fixable: false,
      hadolint_alias: None,
      description: "Avoid copying `.env`, `.git`, SSH private keys, certificates/keys (`.pem`/`.key`), or credential files into image layers.",
    },
    {
      id: "MDL036",
      title: "Avoid system-wide package upgrade in Dockerfile",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Reliability,
      fixable: false,
      hadolint_alias: Some("DL3005"),
      description: "Avoid `apt-get upgrade`/`dist-upgrade`, `apk upgrade`, or `yum`/`dnf upgrade`; update the pinned base image tag instead.",
    },
    {
      id: "MDL037",
      title: "Broad COPY with .dockerignore missing .git/.env exclusions",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Security,
      fixable: false,
      hadolint_alias: None,
      description: "When copying the entire build context (`COPY . .`), `.dockerignore` should exclude `.git` and `.env` to prevent leaking repository history and secrets.",
    },
    {
      id: "MDL038",
      title: "Base image uses an untrusted registry",
      severity: @ast.Severity::Error,
      category: @ast.Category::Security,
      fixable: false,
      hadolint_alias: Some("DL3026"),
      description: "All external `FROM` base images must come from registries listed in `trusted_registries` when registry policy enforcement is enabled.",
    },
    {
      id: "MDL039",
      title: "Missing required OCI LABEL in target stage",
      severity: @ast.Severity::Info,
      category: @ast.Category::Style,
      fixable: false,
      hadolint_alias: Some("DL3049"),
      description: "Target runtime stage should define (or inherit) every label configured in `required_labels`.",
    },
    {
      id: "MDL040",
      title: "Avoid unstable apt CLI; prefer apt-get",
      severity: @ast.Severity::Warning,
      category: @ast.Category::Reliability,
      fixable: true,
      hadolint_alias: Some("DL3027"),
      description: "Debian warns that `apt` does not have a stable CLI interface for scripts; use `apt-get` inside Dockerfiles.",
    },
  ]
}

///|
/// Map a Hadolint rule ID alias (e.g., `DL3007`) to our `MDL` rule ID, or return normalized uppercase ID.
pub fn normalize_rule_id(id : String) -> String {
  let u = id.to_upper()
  match u {
    "DL3002" => "MDL001"
    "DL3020" => "MDL003"
    "DL3004" => "MDL005"
    "DL3007" | "DL3006" => "MDL008"
    "DL3011" => "MDL009"
    "DL3009" => "MDL013"
    "DL3015" => "MDL012"
    "DL3019" => "MDL014"
    "DL3042" => "MDL015"
    "DL3059" => "MDL017"
    "DL3032" => "MDL018"
    "DL3024" => "MDL020"
    "DL3022" => "MDL021"
    "DL3003" => "MDL022"
    "DL3000" => "MDL023"
    "DL4003" => "MDL024"
    "DL4004" => "MDL025"
    "DL3025" => "MDL026"
    "DL4006" => "MDL027"
    "DL4000" => "MDL028"
    "DL3021" => "MDL030"
    "DL3008" | "DL3018" | "DL3013" => "MDL032"
    "DL3014" => "MDL033"
    "DL3005" => "MDL036"
    "DL3026" => "MDL038"
    "DL3049" => "MDL039"
    "DL3027" => "MDL040"
    _ => u
  }
}

///|
/// Check whether an instruction has an inline ignore comment matching `rule_id`.
pub fn is_inst_ignored(inst : @ast.Instruction, rule_id : String) -> Bool {
  let target = rule_id.to_upper()
  for raw in inst.ignored_rules {
    if raw == "ALL" || normalize_rule_id(raw) == target {
      return true
    }
  }
  false
}

///|
/// Extract flat command text from a `CommandForm`.
pub fn command_text(form : @ast.CommandForm) -> String {
  match form {
    @ast.CommandForm::Shell(s) => s
    @ast.CommandForm::Exec(arr) => {
      let buf = StringBuilder()
      for i = 0; i < arr.length(); i = i + 1 {
        if i > 0 {
          buf.write_char(' ')
        }
        buf.write_string(arr[i])
      }
      buf.to_string()
    }
  }
}

///|
/// Split a shell command line into sub-commands separated by `&&`, `||`, `;`, or newline.
pub fn split_shell_segments(cmd : String) -> Array[String] {
  let chars = cmd.to_array()
  let n = chars.length()
  let segments : Array[String] = []
  let buf = StringBuilder()
  let mut quote : Char? = None
  let mut i = 0
  while i < n {
    let c = chars[i]
    match quote {
      Some(q) => {
        buf.write_char(c)
        if c == '\\' && q == '"' && i + 1 < n {
          buf.write_char(chars[i + 1])
          i = i + 2
        } else if c == q {
          quote = None
          i = i + 1
        } else {
          i = i + 1
        }
      }
      None =>
        if c == '"' || c == '\'' {
          quote = Some(c)
          buf.write_char(c)
          i = i + 1
        } else if c == '\n' || c == ';' {
          let seg = @parser.trim_ws(buf.to_string())
          if seg != "" {
            segments.push(seg)
          }
          buf.reset()
          i = i + 1
        } else if i + 1 < n &&
          (
            (c == '&' && chars[i + 1] == '&') ||
            (c == '|' && chars[i + 1] == '|')
          ) {
          let seg = @parser.trim_ws(buf.to_string())
          if seg != "" {
            segments.push(seg)
          }
          buf.reset()
          i = i + 2
        } else {
          buf.write_char(c)
          i = i + 1
        }
    }
  }
  let last = @parser.trim_ws(buf.to_string())
  if last != "" {
    segments.push(last)
  }
  segments
}

///|
/// Check if a shell command contains a single pipe `|` (not `||`) outside quotes.
pub fn has_single_pipe(cmd : String) -> Bool {
  let chars = cmd.to_array()
  let n = chars.length()
  let mut quote : Char? = None
  let mut i = 0
  while i < n {
    let c = chars[i]
    match quote {
      Some(q) =>
        if c == '\\' && q == '"' && i + 1 < n {
          i = i + 2
        } else if c == q {
          quote = None
          i = i + 1
        } else {
          i = i + 1
        }
      None =>
        if c == '"' || c == '\'' {
          quote = Some(c)
          i = i + 1
        } else if c == '|' {
          let prev_pipe = i > 0 && chars[i - 1] == '|'
          let next_pipe = i + 1 < n && chars[i + 1] == '|'
          if !prev_pipe && !next_pipe {
            return true
          }
          i = i + 1
        } else {
          i = i + 1
        }
    }
  }
  false
}

///|
/// Split a segment by single `|` pipes outside quotes.
pub fn split_by_single_pipe(seg : String) -> Array[String] {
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
        if c == '\\' && q == '"' && i + 1 < n {
          buf.write_char(chars[i + 1])
          i = i + 2
        } else if c == q {
          quote = None
          i = i + 1
        } else {
          i = i + 1
        }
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
/// Return the executable basename from a path token (e.g., `/usr/bin/sudo` -> `sudo`).
fn command_basename(tok : String) -> String {
  let chars = tok.to_array()
  let mut last_slash = -1
  for i = 0; i < chars.length(); i = i + 1 {
    if chars[i] == '/' {
      last_slash = i
    }
  }
  if last_slash < 0 {
    return tok
  }
  let buf = StringBuilder()
  for i = last_slash + 1; i < chars.length(); i = i + 1 {
    buf.write_char(chars[i])
  }
  buf.to_string()
}

///|
/// Check whether a shell command invokes `target` in executable command position
/// (ignoring occurrences inside arguments such as `echo "sudo"` or `apt-get purge sudo`).
pub fn invokes_command(cmd : String, target : String) -> Bool {
  let want = target.to_lower()
  let segments = split_shell_segments(cmd)
  for seg in segments {
    let pipe_parts = split_by_single_pipe(seg)
    for part in pipe_parts {
      let tokens = @parser.split_shell_tokens(part)
      let mut idx = 0
      while idx < tokens.length() {
        let tok = tokens[idx]
        // Skip leading environment variable assignments like FOO=bar
        if tok.contains("=") && !tok.has_prefix("-") && !tok.has_prefix("=") {
          idx = idx + 1
          continue
        }
        let base = command_basename(tok).to_lower()
        if base == "env" ||
          base == "command" ||
          base == "exec" ||
          base == "time" {
          idx = idx + 1
          while idx < tokens.length() && tokens[idx].has_prefix("-") {
            idx = idx + 1
          }
          continue
        }
        if base == want {
          return true
        }
        break
      }
    }
  }
  false
}

///|
/// Return the `FROM <parent>` stage inheritance chain ending at `stage_idx` in top-down order
/// (`[root_ancestor, ..., parent, stage]`).
pub fn stage_inheritance_chain(
  graph : @ast.StageGraph,
  stage_idx : Int32,
) -> Array[@ast.BuildStage] {
  let rev : Array[@ast.BuildStage] = []
  if stage_idx < 0 || stage_idx >= graph.stages.length() {
    return rev
  }
  let visited : Array[Int32] = []
  let mut cur = stage_idx
  while cur >= 0 && cur < graph.stages.length() {
    let mut seen = false
    for v in visited {
      if v == cur {
        seen = true
        break
      }
    }
    if seen {
      break
    }
    visited.push(cur)
    rev.push(graph.stages[cur])
    let mut parent = -1
    for e in graph.edges {
      if e.consumer_stage == cur && e.reason.has_prefix("FROM ") {
        parent = e.provider_stage
        break
      }
    }
    cur = parent
  }
  let chain : Array[@ast.BuildStage] = []
  let mut i = rev.length() - 1
  while i >= 0 {
    chain.push(rev[i])
    i = i - 1
  }
  chain
}

///|
/// Check if a command string contains a word token (bounded by whitespace or start/end).
pub fn contains_word(s : String, word : String) -> Bool {
  let tokens = @parser.split_shell_tokens(s)
  for tok in tokens {
    if tok == word {
      return true
    }
  }
  false
}
