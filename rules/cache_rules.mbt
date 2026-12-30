///|
/// Check whether a COPY instruction copies the broad build context (`.`, `./`, `*`).
fn is_broad_context_copy(spec : @ast.CopySpec) -> Bool {
  if spec.from_stage is Some(_) || spec.is_heredoc {
    return false
  }
  for src in spec.sources {
    let t = @parser.trim_ws(src)
    if t == "." || t == "./" || t == "*" || t == "./*" {
      return true
    }
  }
  false
}

///|
/// Check whether a COPY instruction copies a dependency manifest file before source code.
fn is_manifest_copy(spec : @ast.CopySpec) -> Bool {
  for src in spec.sources {
    let l = src.to_lower()
    if l.contains("package.json") ||
      l.contains("package-lock.json") ||
      l.contains("pnpm-lock.yaml") ||
      l.contains("yarn.lock") ||
      l.contains("bun.lock") ||
      l.contains("requirements") ||
      l.contains("pyproject.toml") ||
      l.contains("poetry.lock") ||
      l.contains("uv.lock") ||
      l.contains("pdm.lock") ||
      l.contains("pipfile") ||
      l.contains("go.mod") ||
      l.contains("go.sum") ||
      l.contains("cargo.toml") ||
      l.contains("cargo.lock") ||
      l.contains("moon.mod") ||
      l.contains("moon.pkg") ||
      l.contains("gemfile") ||
      l.contains("composer.json") ||
      l.contains("pom.xml") ||
      l.contains("build.gradle") ||
      l.contains("mix.exs") ||
      l.contains("mix.lock") ||
      l.contains(".csproj") ||
      l.contains("directory.packages.props") {
      return true
    }
  }
  false
}

///|
/// Check whether a RUN command installs project dependencies (which benefit from manifest-first caching).
fn detect_dep_install_tool(cmd : String) -> String? {
  let l = cmd.to_lower()
  if l.contains("npm install") || l.contains("npm ci") {
    return Some("npm")
  }
  if l.contains("pnpm install") || l.contains("pnpm i ") || l == "pnpm i" {
    return Some("pnpm")
  }
  if l.contains("bun install") || l.contains("bun i ") || l == "bun i" {
    return Some("bun")
  }
  if l.contains("yarn install") || l == "yarn" || l.contains("yarn --frozen") {
    return Some("yarn")
  }
  if l.contains("pip install") ||
    l.contains("pip3 install") ||
    l.contains("uv pip install") {
    return Some("pip")
  }
  if l.contains("poetry install") ||
    l.contains("uv sync") ||
    l.contains("pdm install") ||
    l.contains("pipenv install") {
    return Some("python")
  }
  if l.contains("go mod download") {
    return Some("go")
  }
  if l.contains("cargo fetch") || l.contains("cargo build") {
    return Some("cargo")
  }
  if l.contains("moon fetch") || l.contains("moon update") {
    return Some("moon")
  }
  if l.contains("dotnet restore") {
    return Some("dotnet")
  }
  if l.contains("mvn dependency:go-offline") {
    return Some("maven")
  }
  if l.contains("mix deps.get") {
    return Some("mix")
  }
  if l.contains("bundle install") {
    return Some("bundler")
  }
  if l.contains("composer install") {
    return Some("composer")
  }
  None
}

///|
/// Check whether a RUN instruction uses BuildKit cache mount (`--mount=type=cache,...`).
fn has_cache_mount(flags : Array[String]) -> Bool {
  for f in flags {
    if f.to_lower().contains("type=cache") {
      return true
    }
  }
  false
}

///|
/// Check whether a command string runs `apt-get update` or `apt update`.
fn has_apt_update(cmd : String) -> Bool {
  let segments = split_shell_segments(cmd)
  for seg in segments {
    let tokens = @parser.split_shell_tokens(seg)
    for i = 0; i + 1 < tokens.length(); i = i + 1 {
      if (tokens[i] == "apt-get" || tokens[i] == "apt") &&
        tokens[i + 1] == "update" {
        return true
      }
    }
  }
  false
}

///|
/// Check whether a command string runs `apt-get install` or `apt install`.
fn has_apt_install(cmd : String) -> Bool {
  let segments = split_shell_segments(cmd)
  for seg in segments {
    let tokens = @parser.split_shell_tokens(seg)
    let mut saw_apt = false
    for tok in tokens {
      if tok == "apt-get" || tok == "apt" {
        saw_apt = true
      } else if saw_apt && tok == "install" {
        return true
      }
    }
  }
  false
}

///|
/// Check whether `apk add` appears in the command without `--no-cache`.
fn has_apk_add_without_no_cache(cmd : String) -> Bool {
  let segments = split_shell_segments(cmd)
  for seg in segments {
    let tokens = @parser.split_shell_tokens(seg)
    let mut saw_apk = false
    let mut saw_add = false
    let mut saw_no_cache = false
    for tok in tokens {
      if tok == "apk" {
        saw_apk = true
      } else if saw_apk && tok == "add" {
        saw_add = true
      } else if saw_apk && tok == "--no-cache" {
        saw_no_cache = true
      }
    }
    if saw_apk && saw_add && !saw_no_cache {
      return true
    }
  }
  false
}

///|
/// Check whether `pip install` / `pip3 install` appears without `--no-cache-dir`.
fn has_pip_install_without_no_cache(cmd : String) -> Bool {
  let segments = split_shell_segments(cmd)
  for seg in segments {
    let tokens = @parser.split_shell_tokens(seg)
    let mut is_pip_install = false
    let mut has_no_cache = false
    for i = 0; i < tokens.length(); i = i + 1 {
      let t = tokens[i]
      if (t == "pip" || t == "pip3") &&
        i + 1 < tokens.length() &&
        tokens[i + 1] == "install" {
        is_pip_install = true
      } else if t == "-m" &&
        i + 2 < tokens.length() &&
        tokens[i + 1] == "pip" &&
        tokens[i + 2] == "install" {
        is_pip_install = true
      } else if t == "--no-cache-dir" {
        has_no_cache = true
      }
    }
    if is_pip_install && !has_no_cache {
      return true
    }
  }
  false
}

///|
/// Check whether `npm install` (without `-g`/`--global`) appears in the command.
fn has_local_npm_install(cmd : String) -> Bool {
  let segments = split_shell_segments(cmd)
  for seg in segments {
    let tokens = @parser.split_shell_tokens(seg)
    if tokens.length() >= 2 &&
      tokens[0] == "npm" &&
      (tokens[1] == "install" || tokens[1] == "i") {
      let mut is_global = false
      for t in tokens {
        if t == "-g" || t == "--global" {
          is_global = true
        }
      }
      if !is_global {
        return true
      }
    }
  }
  false
}

///|
/// Check whether `yum install` or `dnf install` appears without `clean all`.
fn has_yum_dnf_without_clean(cmd : String) -> Bool {
  let l = cmd.to_lower()
  let has_install = l.contains("yum install") ||
    l.contains("yum -y install") ||
    l.contains("dnf install") ||
    l.contains("dnf -y install")
  if !has_install {
    return false
  }
  !(l.contains("yum clean all") ||
  l.contains("dnf clean all") ||
  l.contains("/var/cache/yum") ||
  l.contains("/var/cache/dnf"))
}

///|
/// Check whether an `apt-get install` / `apt install` segment omits `-y` / `--yes` / `--assume-yes`.
fn has_apt_install_without_yes(cmd : String) -> Bool {
  let segments = split_shell_segments(cmd)
  for seg in segments {
    let tokens = @parser.split_shell_tokens(seg)
    let mut saw_apt = false
    let mut saw_install = false
    let mut saw_yes = false
    for tok in tokens {
      if tok == "apt-get" || tok == "apt" {
        saw_apt = true
      } else if saw_apt && tok == "install" {
        saw_install = true
      } else if saw_apt {
        if tok == "-y" ||
          tok == "--yes" ||
          tok == "--assume-yes" ||
          tok == "-qq" {
          saw_yes = true
        } else if tok.has_prefix("-") &&
          !tok.has_prefix("--") &&
          tok.contains("y") {
          saw_yes = true
        }
      }
    }
    if saw_apt && saw_install && !saw_yes {
      return true
    }
  }
  false
}

///|
/// Compute whether a stage inherits `ENV PIP_NO_CACHE_DIR=1` from ancestor `FROM <stage>` stages.
fn inherited_pip_no_cache_env(
  graph : @ast.StageGraph,
  stage_idx : Int32,
) -> Bool {
  let chain = stage_inheritance_chain(graph, stage_idx)
  let mut enabled = false
  // Check ancestors only (all elements except the final element = current stage)
  for i = 0; i + 1 < chain.length(); i = i + 1 {
    for inst in chain[i].instructions {
      match inst.kind {
        @ast.InstructionKind::Env(kvs, _) =>
          for kv in kvs {
            if kv.key.to_upper() == "PIP_NO_CACHE_DIR" {
              match kv.value {
                Some(v) =>
                  enabled = v == "1" ||
                    v.to_lower() == "true" ||
                    v.to_lower() == "on"
                None => ()
              }
            }
          }
        _ => ()
      }
    }
  }
  enabled
}

///|
/// Run all BuildKit Layer Cache & Performance rules (MDL010-MDL018).
pub fn run_cache_rules(
  graph : @ast.StageGraph,
  out : Array[@ast.Diagnostic],
) -> Unit {
  for st in graph.stages {
    let mut saw_manifest_copy = false
    let mut broad_copy_line : Int32? = None
    let mut prev_was_run = false
    let mut pip_no_cache_env = inherited_pip_no_cache_env(graph, st.index)

    for inst in st.instructions {
      match inst.kind {
        @ast.InstructionKind::Env(kvs, _) => {
          prev_was_run = false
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
        }
        @ast.InstructionKind::Copy(spec) | @ast.InstructionKind::Add(spec) => {
          prev_was_run = false
          if is_manifest_copy(spec) {
            saw_manifest_copy = true
          }
          if is_broad_context_copy(spec) && !saw_manifest_copy {
            broad_copy_line = Some(inst.span.start_line)
          }
        }
        @ast.InstructionKind::Run(flags, form) => {
          let cmd = command_text(form)
          let uses_cache_mount = has_cache_mount(flags)

          // MDL010: Layer cache busting (broad COPY . . before dependency install)
          match (broad_copy_line, detect_dep_install_tool(cmd)) {
            (Some(copy_ln), Some(tool)) => {
              if !is_inst_ignored(inst, "MDL010") {
                out.push({
                  rule_id: "MDL010",
                  severity: @ast.Severity::Warning,
                  category: @ast.Category::Performance,
                  span: inst.span,
                  message: "Layer cache busting: broad `COPY . .` (line \{copy_ln}) precedes `\{tool}` dependency install.",
                  suggestion: "Copy only dependency manifests (e.g., `package.json`/lockfile or `requirements.txt`) first, run install, then `COPY . .` so dependencies stay cached.",
                  fixable: false,
                })
              }
              // Only report once per stage
              broad_copy_line = None
            }
            _ => ()
          }

          // MDL011: Standalone apt-get update
          let apt_upd = has_apt_update(cmd)
          let apt_inst = has_apt_install(cmd)
          if apt_upd && !apt_inst && !is_inst_ignored(inst, "MDL011") {
            out.push({
              rule_id: "MDL011",
              severity: @ast.Severity::Warning,
              category: @ast.Category::Performance,
              span: inst.span,
              message: "`apt-get update` is executed in its own `RUN` layer without `apt-get install`.",
              suggestion: "Chain `apt-get update && apt-get install -y --no-install-recommends ...` in the same `RUN` instruction to avoid stale package index cache.",
              fixable: false,
            })
          }

          // MDL012: apt-get install without --no-install-recommends
          if apt_inst &&
            !cmd.contains("--no-install-recommends") &&
            !is_inst_ignored(inst, "MDL012") {
            out.push({
              rule_id: "MDL012",
              severity: @ast.Severity::Info,
              category: @ast.Category::Performance,
              span: inst.span,
              message: "`apt-get install` without `--no-install-recommends` pulls unnecessary extra packages.",
              suggestion: "Add `--no-install-recommends` to `apt-get install` to reduce image size.",
              fixable: true,
            })
          }

          // MDL013: apt-get install without cleaning /var/lib/apt/lists/*
          if apt_inst &&
            !uses_cache_mount &&
            !cmd.contains("/var/lib/apt/lists") &&
            !is_inst_ignored(inst, "MDL013") {
            let can_autofix_lists = inst.span.start_line == inst.span.end_line &&
              form is @ast.CommandForm::Shell(_) &&
              !cmd.contains("<<")
            out.push({
              rule_id: "MDL013",
              severity: @ast.Severity::Warning,
              category: @ast.Category::Performance,
              span: inst.span,
              message: "`apt-get install` does not remove `/var/lib/apt/lists/*` in the same layer.",
              suggestion: "Append `&& rm -rf /var/lib/apt/lists/*` at the end of the `RUN` instruction (or use a BuildKit cache mount).",
              fixable: can_autofix_lists,
            })
          }

          // MDL014: apk add without --no-cache
          if !uses_cache_mount &&
            has_apk_add_without_no_cache(cmd) &&
            !is_inst_ignored(inst, "MDL014") {
            out.push({
              rule_id: "MDL014",
              severity: @ast.Severity::Warning,
              category: @ast.Category::Performance,
              span: inst.span,
              message: "`apk add` used without `--no-cache`, leaving package index cache in the image layer.",
              suggestion: "Use `apk add --no-cache <packages>` to keep Alpine layers minimal.",
              fixable: true,
            })
          }

          // MDL015: pip install without --no-cache-dir
          if !uses_cache_mount &&
            !pip_no_cache_env &&
            has_pip_install_without_no_cache(cmd) &&
            !is_inst_ignored(inst, "MDL015") {
            out.push({
              rule_id: "MDL015",
              severity: @ast.Severity::Warning,
              category: @ast.Category::Performance,
              span: inst.span,
              message: "`pip install` used without `--no-cache-dir`, bloating the image with cached wheels.",
              suggestion: "Pass `--no-cache-dir` to `pip install`, set `ENV PIP_NO_CACHE_DIR=1`, or use `--mount=type=cache,target=/root/.cache/pip`.",
              fixable: true,
            })
          }

          // MDL016: npm install instead of npm ci
          if has_local_npm_install(cmd) && !is_inst_ignored(inst, "MDL016") {
            out.push({
              rule_id: "MDL016",
              severity: @ast.Severity::Info,
              category: @ast.Category::Performance,
              span: inst.span,
              message: "`npm install` can drift from `package-lock.json` and is slower than `npm ci` in CI/Docker builds.",
              suggestion: "Prefer `npm ci` (e.g., `npm ci --omit=dev` for production) for reproducible builds.",
              fixable: false,
            })
          }

          // MDL017: Consecutive RUN instructions
          if prev_was_run && !is_inst_ignored(inst, "MDL017") {
            out.push({
              rule_id: "MDL017",
              severity: @ast.Severity::Info,
              category: @ast.Category::Performance,
              span: inst.span,
              message: "Consecutive `RUN` instructions create extra layers.",
              suggestion: "Combine related consecutive `RUN` commands using `&&` to reduce layer count.",
              fixable: false,
            })
          }

          // MDL018: yum/dnf install without clean all
          if !uses_cache_mount &&
            has_yum_dnf_without_clean(cmd) &&
            !is_inst_ignored(inst, "MDL018") {
            out.push({
              rule_id: "MDL018",
              severity: @ast.Severity::Warning,
              category: @ast.Category::Performance,
              span: inst.span,
              message: "`yum`/`dnf install` without cleaning RPM metadata cache.",
              suggestion: "Append `&& yum clean all` (or `dnf clean all`) in the same `RUN` layer.",
              fixable: false,
            })
          }

          prev_was_run = true
        }
        _ => prev_was_run = false
      }
    }
  }
}
