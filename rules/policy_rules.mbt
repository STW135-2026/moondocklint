///|
/// Check whether an image reference matches an entry in `trusted_registries`.
fn matches_trusted_registry(
  full_image : String,
  trusted_registries : Array[String],
) -> Bool {
  let img = full_image.to_lower()
  for raw in trusted_registries {
    let entry = @parser.trim_ws(raw).to_lower()
    if entry == "" {
      continue
    }
    if img == entry || img.has_prefix(entry) {
      return true
    }
    if !entry.has_suffix("/") &&
      !entry.has_suffix(":") &&
      (img.has_prefix("\{entry}/") || img.has_prefix("\{entry}:")) {
      return true
    }
  }
  false
}

///|
/// Run policy-driven and cross-file rules (`MDL037` `.dockerignore`, `MDL038` trusted registries, `MDL039` required labels).
pub fn run_policy_rules(
  df : @ast.Dockerfile,
  graph : @ast.StageGraph,
  policy : @ast.LintPolicy,
  out : Array[@ast.Diagnostic],
) -> Unit {
  // MDL037: Cross-check broad `COPY . .` / `ADD . .` against `.dockerignore`
  match policy.dockerignore {
    Some(ignore_text) => {
      let parsed = @parser.parse_dockerignore(ignore_text)
      let missing : Array[String] = []
      if !parsed.is_ignored(".git") {
        missing.push(".git")
      }
      if !parsed.is_ignored(".env") {
        missing.push(".env")
      }
      if !missing.is_empty() {
        let missing_str = join_strings(missing, ", ")
        for inst in df.instructions {
          match inst.kind {
            @ast.InstructionKind::Copy(spec)
            | @ast.InstructionKind::Add(spec) =>
              if is_broad_context_copy(spec) && !is_inst_ignored(inst, "MDL037") {
                out.push({
                  rule_id: "MDL037",
                  severity: @ast.Severity::Warning,
                  category: @ast.Category::Security,
                  span: inst.span,
                  message: "Broad context copy (`COPY . .`) with `.dockerignore` not excluding: \{missing_str}.",
                  suggestion: "Add `\{missing_str}` entries to `.dockerignore` so secrets and VCS history are excluded from the build context.",
                  fixable: false,
                })
              }
            _ => ()
          }
        }
      }
    }
    None => ()
  }

  // MDL038: Trusted registry allowlist enforcement on external FROM images
  if !policy.trusted_registries.is_empty() {
    let stage_aliases : Map[String, Int32] = Map([])
    for st in graph.stages {
      match st.alias_name {
        Some(a) => stage_aliases.set(a.to_lower(), st.index)
        None => ()
      }
    }
    let mut stage_idx = -1
    for inst in df.instructions {
      match inst.kind {
        @ast.InstructionKind::From(spec) => {
          stage_idx = stage_idx + 1
          if !is_inst_ignored(inst, "MDL038") {
            let img_lower = spec.image.to_lower()
            let is_local_stage = match stage_aliases.get(img_lower) {
              Some(prev) => prev < stage_idx
              None => false
            }
            let is_var = spec.image.has_prefix("$")
            if img_lower != "scratch" && !is_local_stage && !is_var {
              let full_img = @graph.format_from_image(spec)
              if !matches_trusted_registry(full_img, policy.trusted_registries) {
                let allowed = join_strings(policy.trusted_registries, ", ")
                out.push({
                  rule_id: "MDL038",
                  severity: @ast.Severity::Error,
                  category: @ast.Category::Security,
                  span: inst.span,
                  message: "Base image `\{full_img}` does not match any trusted registry (`\{allowed}`).",
                  suggestion: "Use an approved base image from your organization's trusted registry allowlist.",
                  fixable: false,
                })
              }
            }
          }
        }
        _ => ()
      }
    }
  }

  // MDL039: Required OCI labels on the active target stage (walking FROM <parent> inheritance chain)
  if !policy.required_labels.is_empty() && !graph.stages.is_empty() {
    let target_idx = match graph.target_stage {
      Some(t) => t
      None => graph.stages.length() - 1
    }
    let target_stage = graph.stages[target_idx]
    let mut target_from_inst : @ast.Instruction? = None
    let mut seen_from = 0
    for inst in df.instructions {
      match inst.kind {
        @ast.InstructionKind::From(_) => {
          if seen_from == target_idx {
            target_from_inst = Some(inst)
          }
          seen_from = seen_from + 1
        }
        _ => ()
      }
    }
    let ignored_mdl039 = match target_from_inst {
      Some(fi) => is_inst_ignored(fi, "MDL039")
      None => false
    }
    if !ignored_mdl039 {
      let defined_labels : Map[String, Bool] = Map([])
      let chain = stage_inheritance_chain(graph, target_idx)
      for st in chain {
        for inst in st.instructions {
          match inst.kind {
            @ast.InstructionKind::Label(kvs) =>
              for kv in kvs {
                defined_labels.set(kv.key.to_lower(), true)
              }
            _ => ()
          }
        }
      }
      for req in policy.required_labels {
        let key = @parser.trim_ws(req)
        if key != "" && !(defined_labels.get(key.to_lower()) is Some(true)) {
          out.push({
            rule_id: "MDL039",
            severity: @ast.Severity::Info,
            category: @ast.Category::Style,
            span: target_stage.span,
            message: "Target stage is missing required label `\{key}`.",
            suggestion: "Add `LABEL \{key}=\"...\"` to the final/target stage or an inherited base stage.",
            fixable: false,
          })
        }
      }
    }
  }
}
