///|
/// Parse a non-negative integer string, returning `None` if any char is non-digit.
fn parse_nonneg_int(s : String) -> Int32? {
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
/// Check whether a `--from` reference looks like an external image reference
/// (contains `:`, `/`, or `@`) rather than a local stage name/index.
fn looks_like_external_image(ref_str : String) -> Bool {
  ref_str.contains(":") || ref_str.contains("/") || ref_str.contains("@")
}

///|
/// Check if an Int array contains a given value.
fn contains_int(arr : Array[Int32], target : Int32) -> Bool {
  for x in arr {
    if x == target {
      return true
    }
  }
  false
}

///|
/// Trim leading and trailing ASCII whitespace without depending on `@parser`.
fn trim_ascii(s : String) -> String {
  let chars = s.to_array()
  let mut start = 0
  let mut end = chars.length()
  while start < end &&
        (
          chars[start] == ' ' ||
          chars[start] == '\t' ||
          chars[start] == '\r' ||
          chars[start] == '\n'
        ) {
    start = start + 1
  }
  while end > start &&
        (
          chars[end - 1] == ' ' ||
          chars[end - 1] == '\t' ||
          chars[end - 1] == '\r' ||
          chars[end - 1] == '\n'
        ) {
    end = end - 1
  }
  let buf = StringBuilder()
  for i = start; i < end; i = i + 1 {
    buf.write_char(chars[i])
  }
  buf.to_string()
}

///|
/// Split a string by a single character delimiter.
fn split_by_char(s : String, sep : Char) -> Array[String] {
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
/// Extract the `from=<stage>` value from a BuildKit `RUN --mount=...` flag, if present.
fn extract_mount_from_stage(flag : String) -> String? {
  if !flag.to_lower().has_prefix("--mount=") {
    return None
  }
  let chars = flag.to_array()
  let buf = StringBuilder()
  for i = 8; i < chars.length(); i = i + 1 {
    buf.write_char(chars[i])
  }
  let body = buf.to_string()
  for part in split_by_char(body, ',') {
    let trimmed = trim_ascii(part)
    if trimmed.to_lower().has_prefix("from=") {
      let pc = trimmed.to_array()
      let vbuf = StringBuilder()
      for j = 5; j < pc.length(); j = j + 1 {
        let ch = pc[j]
        if ch != '"' && ch != '\'' {
          vbuf.write_char(ch)
        }
      }
      let v = trim_ascii(vbuf.to_string())
      if v != "" {
        return Some(v)
      }
    }
  }
  None
}

///|
/// Resolve a `--from=<ref>` or `--mount=...,from=<ref>` reference against earlier stages.
fn record_stage_ref(
  consumer_idx : Int32,
  ref_raw : String,
  reason : String,
  line : Int32,
  stages_len : Int32,
  alias_to_index : Map[String, Int32],
  edges : Array[@ast.StageEdge],
  invalid_from_refs : Array[(Int32, String, Int32)],
) -> Unit {
  match parse_nonneg_int(ref_raw) {
    Some(ref_idx) =>
      if ref_idx < consumer_idx && ref_idx < stages_len {
        edges.push({
          provider_stage: ref_idx,
          consumer_stage: consumer_idx,
          reason,
          line,
        })
      } else {
        invalid_from_refs.push((consumer_idx, ref_raw, line))
      }
    None => {
      let key = ref_raw.to_lower()
      match alias_to_index.get(key) {
        Some(target_idx) =>
          if target_idx < consumer_idx {
            edges.push({
              provider_stage: target_idx,
              consumer_stage: consumer_idx,
              reason,
              line,
            })
          } else {
            invalid_from_refs.push((consumer_idx, ref_raw, line))
          }
        None =>
          if !looks_like_external_image(ref_raw) && !ref_raw.has_prefix("$") {
            // Unrecognized bare name with no `:` or `/` may be a typo or external image without tag
            invalid_from_refs.push((consumer_idx, ref_raw, line))
          }
      }
    }
  }
}

///|
/// Locate a stage index by case-insensitive alias name or numeric index string.
pub fn find_stage_index(graph : @ast.StageGraph, target : String) -> Int32? {
  let trimmed = trim_ascii(target)
  if trimmed == "" {
    return None
  }
  let lower = trimmed.to_lower()
  for st in graph.stages {
    match st.alias_name {
      Some(a) => if a.to_lower() == lower { return Some(st.index) }
      None => ()
    }
  }
  match parse_nonneg_int(trimmed) {
    Some(idx) => if idx < graph.stages.length() { Some(idx) } else { None }
    None => None
  }
}

///|
/// Build the multi-stage dependency graph from a parsed Dockerfile.
/// When `target_stage` is `Some(name)`, reachability is computed backward from that stage alias/index.
pub fn analyze(
  df : @ast.Dockerfile,
  target_stage~ : String? = None,
) -> @ast.StageGraph {
  let global_args : Array[@ast.Instruction] = []
  let stages : Array[@ast.BuildStage] = []
  let alias_to_index : Map[String, Int32] = Map([])
  let alias_first_line : Map[String, Int32] = Map([])
  let duplicate_aliases : Array[(String, Int32, Int32)] = []

  // Pass 1: Partition instructions into global ARGs and build stages
  let mut cur_stage_idx = -1
  for inst in df.instructions {
    match inst.kind {
      @ast.InstructionKind::From(spec) => {
        let idx = stages.length()
        match spec.alias_name {
          Some(alias_raw) => {
            let key = alias_raw.to_lower()
            match alias_first_line.get(key) {
              Some(first_line) =>
                duplicate_aliases.push(
                  (alias_raw, first_line, inst.span.start_line),
                )
              None => {
                alias_to_index.set(key, idx)
                alias_first_line.set(key, inst.span.start_line)
              }
            }
          }
          None => ()
        }
        stages.push({
          index: idx,
          alias_name: spec.alias_name,
          from_spec: spec,
          span: inst.span,
          instructions: [],
        })
        cur_stage_idx = idx
      }
      _ =>
        if cur_stage_idx < 0 {
          global_args.push(inst)
        } else {
          stages[cur_stage_idx].instructions.push(inst)
        }
    }
  }

  // Pass 2: Resolve inter-stage edges (FROM <alias> and COPY/ADD --from=<ref>)
  let edges : Array[@ast.StageEdge] = []
  let invalid_from_refs : Array[(Int32, String, Int32)] = []

  for st in stages {
    let idx = st.index
    // Check if `FROM <image>` actually inherits from an earlier named stage
    if st.from_spec.tag is None && st.from_spec.digest is None {
      let base_key = st.from_spec.image.to_lower()
      match alias_to_index.get(base_key) {
        Some(prev_idx) =>
          if prev_idx < idx {
            edges.push({
              provider_stage: prev_idx,
              consumer_stage: idx,
              reason: "FROM \{st.from_spec.image}",
              line: st.span.start_line,
            })
          }
        None => ()
      }
    }

    // Check COPY/ADD --from=... and RUN --mount=...,from=... inside this stage
    for inst in st.instructions {
      match inst.kind {
        @ast.InstructionKind::Copy(spec) =>
          match spec.from_stage {
            Some(ref_raw) =>
              record_stage_ref(
                idx,
                ref_raw,
                "COPY --from=\{ref_raw}",
                inst.span.start_line,
                stages.length(),
                alias_to_index,
                edges,
                invalid_from_refs,
              )
            None => ()
          }
        @ast.InstructionKind::Add(spec) =>
          match spec.from_stage {
            Some(ref_raw) =>
              record_stage_ref(
                idx,
                ref_raw,
                "ADD --from=\{ref_raw}",
                inst.span.start_line,
                stages.length(),
                alias_to_index,
                edges,
                invalid_from_refs,
              )
            None => ()
          }
        @ast.InstructionKind::Run(flags, _) =>
          for f in flags {
            match extract_mount_from_stage(f) {
              Some(ref_raw) =>
                record_stage_ref(
                  idx,
                  ref_raw,
                  "RUN --mount(from=\{ref_raw})",
                  inst.span.start_line,
                  stages.length(),
                  alias_to_index,
                  edges,
                  invalid_from_refs,
                )
              None => ()
            }
          }
        _ => ()
      }
    }
  }

  // Pass 3: Backward reachability from the active target stage (default: final stage)
  let reachable_stages : Array[Int32] = []
  let unused_stages : Array[Int32] = []
  let resolved_target : Int32? = if stages.is_empty() {
    None
  } else {
    let default_idx = stages.length() - 1
    match target_stage {
      None => Some(default_idx)
      Some(req) => {
        let trimmed = trim_ascii(req)
        if trimmed == "" {
          Some(default_idx)
        } else {
          match alias_to_index.get(trimmed.to_lower()) {
            Some(a_idx) => Some(a_idx)
            None =>
              match parse_nonneg_int(trimmed) {
                Some(n_idx) =>
                  if n_idx < stages.length() {
                    Some(n_idx)
                  } else {
                    Some(default_idx)
                  }
                None => Some(default_idx)
              }
          }
        }
      }
    }
  }
  match resolved_target {
    Some(target_idx) => {
      let queue : Array[Int32] = [target_idx]
      reachable_stages.push(target_idx)
      let mut head = 0
      while head < queue.length() {
        let cur = queue[head]
        head = head + 1
        for e in edges {
          if e.consumer_stage == cur &&
            !contains_int(reachable_stages, e.provider_stage) {
            reachable_stages.push(e.provider_stage)
            queue.push(e.provider_stage)
          }
        }
      }
      for st in stages {
        if !contains_int(reachable_stages, st.index) {
          unused_stages.push(st.index)
        }
      }
    }
    None => ()
  }

  {
    global_args,
    stages,
    edges,
    target_stage: resolved_target,
    reachable_stages,
    unused_stages,
    duplicate_aliases,
    invalid_from_refs,
  }
}

///|
/// Format a human-readable stage title like `stage 0 (builder): node:20-alpine`.
pub fn stage_display_name(stage : @ast.BuildStage) -> String {
  let alias_part = match stage.alias_name {
    Some(a) => " (\{a})"
    None => ""
  }
  let img = format_from_image(stage.from_spec)
  "stage \{stage.index}\{alias_part}: \{img}"
}

///|
/// Reconstruct the image reference string from a `FromSpec`.
pub fn format_from_image(spec : @ast.FromSpec) -> String {
  let buf = StringBuilder()
  buf.write_string(spec.image)
  match spec.tag {
    Some(t) => {
      buf.write_char(':')
      buf.write_string(t)
    }
    None => ()
  }
  match spec.digest {
    Some(d) => {
      buf.write_char('@')
      buf.write_string(d)
    }
    None => ()
  }
  buf.to_string()
}

///|
/// Render the multi-stage build DAG as an ASCII summary for terminal output.
pub fn render_ascii(graph : @ast.StageGraph) -> String {
  if graph.stages.is_empty() {
    return "(no build stages found)"
  }
  let buf = StringBuilder()
  let last_idx = graph.stages.length() - 1
  let target_idx = match graph.target_stage {
    Some(t) => t
    None => last_idx
  }
  buf.write_string(
    "Multi-Stage Build Graph (\{graph.stages.length()} stages, \{graph.edges.length()} edges)\n",
  )
  for st in graph.stages {
    let tag = if st.index == target_idx {
      if target_idx == last_idx {
        " [FINAL]"
      } else {
        " [TARGET]"
      }
    } else if contains_int(graph.unused_stages, st.index) {
      " [UNUSED]"
    } else {
      ""
    }
    buf.write_string(
      "  * \{stage_display_name(st)}\{tag} (line \{st.span.start_line})\n",
    )
    for e in graph.edges {
      if e.consumer_stage == st.index {
        let prov = graph.stages[e.provider_stage]
        let prov_label = match prov.alias_name {
          Some(a) => a
          None => "stage \{prov.index}"
        }
        buf.write_string(
          "      <- \{prov_label} via \{e.reason} (line \{e.line})\n",
        )
      }
    }
  }
  buf.to_string()
}

///|
/// Escape text for Mermaid labels.
fn escape_mermaid(s : String) -> String {
  let buf = StringBuilder()
  for c in s {
    if c == '"' {
      buf.write_string("'")
    } else {
      buf.write_char(c)
    }
  }
  buf.to_string()
}

///|
/// Render the multi-stage build DAG as a Mermaid flowchart.
pub fn render_mermaid(graph : @ast.StageGraph) -> String {
  let buf = StringBuilder()
  buf.write_string("flowchart LR\n")
  if graph.stages.is_empty() {
    buf.write_string("  empty[\"No FROM stages\"]\n")
    return buf.to_string()
  }
  let last_idx = graph.stages.length() - 1
  let target_idx = match graph.target_stage {
    Some(t) => t
    None => last_idx
  }
  for st in graph.stages {
    let title = match st.alias_name {
      Some(a) => "stage \{st.index}: \{a}"
      None => "stage \{st.index}"
    }
    let img = escape_mermaid(format_from_image(st.from_spec))
    let suffix = if st.index == target_idx {
      if target_idx == last_idx {
        " (final)"
      } else {
        " (target)"
      }
    } else if contains_int(graph.unused_stages, st.index) {
      " (unused)"
    } else {
      ""
    }
    buf.write_string("  S\{st.index}[\"\{title}\{suffix}\\n\{img}\"]\n")
  }
  for e in graph.edges {
    let label = escape_mermaid(e.reason)
    buf.write_string(
      "  S\{e.provider_stage} -->|\"\{label}\"| S\{e.consumer_stage}\n",
    )
  }
  buf.write_string(
    "  style S\{target_idx} fill:#dcfce7,stroke:#16a34a,stroke-width:2px\n",
  )
  for u in graph.unused_stages {
    buf.write_string(
      "  style S\{u} fill:#fef3c7,stroke:#d97706,stroke-dasharray: 5 5\n",
    )
  }
  buf.to_string()
}

///|
/// Escape XML entities for SVG output.
fn escape_xml(s : String) -> String {
  let buf = StringBuilder()
  for c in s {
    match c {
      '&' => buf.write_string("&amp;")
      '<' => buf.write_string("&lt;")
      '>' => buf.write_string("&gt;")
      '"' => buf.write_string("&quot;")
      '\'' => buf.write_string("&#39;")
      _ => buf.write_char(c)
    }
  }
  buf.to_string()
}

///|
/// Truncate a string cleanly to max_len characters for SVG node labels.
fn truncate_label(s : String, max_len : Int32) -> String {
  let chars = s.to_array()
  if chars.length() <= max_len {
    return s
  }
  let buf = StringBuilder()
  let mut i = 0
  while i < max_len - 1 {
    buf.write_char(chars[i])
    i = i + 1
  }
  buf.write_char('…')
  buf.to_string()
}

///|
/// Render a clean, standalone SVG visualization of the multi-stage build DAG.
pub fn render_svg(graph : @ast.StageGraph) -> String {
  let count = graph.stages.length()
  if count == 0 {
    return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"360\" height=\"80\"><rect width=\"360\" height=\"80\" rx=\"10\" fill=\"#0f172a\"/><text x=\"180\" y=\"45\" fill=\"#94a3b8\" font-family=\"monospace\" font-size=\"13\" text-anchor=\"middle\">No FROM build stages found</text></svg>"
  }
  let node_w = 210
  let node_h = 68
  let gap_x = 64
  let pad_x = 28
  let pad_y = 46
  let mut non_adj_total = 0
  for e in graph.edges {
    if e.consumer_stage - e.provider_stage > 1 {
      non_adj_total = non_adj_total + 1
    }
  }
  let width = pad_x * 2 + count * node_w + (count - 1) * gap_x
  let extra_h = if non_adj_total > 0 { 34 + non_adj_total * 24 } else { 18 }
  let height = pad_y * 2 + node_h + extra_h
  let last_idx = count - 1
  let target_idx = match graph.target_stage {
    Some(t) => t
    None => last_idx
  }
  let buf = StringBuilder()
  buf.write_string(
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 \{width} \{height}\" width=\"\{width}\" height=\"\{height}\">",
  )
  buf.write_string(
    "<defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#38bdf8\"/></marker><marker id=\"arrow-from\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#34d399\"/></marker><marker id=\"arrow-mount\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#a78bfa\"/></marker></defs>",
  )
  buf.write_string(
    "<rect width=\"\{width}\" height=\"\{height}\" rx=\"12\" fill=\"#0f172a\"/>",
  )
  // Draw curved edges first
  let mut non_adj_idx = 0
  for e in graph.edges {
    let (stroke_color, label_color, marker_id) = if e.reason.has_prefix("RUN ") {
      ("#a78bfa", "#c4b5fd", "arrow-mount")
    } else if e.reason.has_prefix("FROM ") {
      ("#34d399", "#6ee7b7", "arrow-from")
    } else {
      ("#38bdf8", "#7dd3fc", "arrow")
    }
    let x1 = pad_x + e.provider_stage * (node_w + gap_x) + node_w
    let y1 = pad_y + node_h / 2
    let x2 = pad_x + e.consumer_stage * (node_w + gap_x)
    let y2 = pad_y + node_h / 2
    let span = e.consumer_stage - e.provider_stage
    if span == 1 {
      buf.write_string(
        "<line x1=\"\{x1}\" y1=\"\{y1}\" x2=\"\{x2 - 4}\" y2=\"\{y2}\" stroke=\"\{stroke_color}\" stroke-width=\"2\" marker-end=\"url(#\{marker_id})\"/>",
      )
      let mx = (x1 + x2) / 2
      buf.write_string(
        "<text x=\"\{mx}\" y=\"\{y1 - 8}\" fill=\"\{label_color}\" font-family=\"monospace\" font-size=\"10\" text-anchor=\"middle\">\{escape_xml(truncate_label(e.reason, 20))}</text>",
      )
    } else {
      let mid_x = (x1 + x2) / 2
      let arc_y = pad_y + node_h + 26 + non_adj_idx * 24
      let sx = pad_x + e.provider_stage * (node_w + gap_x) + node_w / 2
      let ex = pad_x + e.consumer_stage * (node_w + gap_x) + node_w / 2
      let sy = pad_y + node_h
      buf.write_string(
        "<path d=\"M \{sx} \{sy} Q \{mid_x} \{arc_y + 18} \{ex} \{sy + 4}\" fill=\"none\" stroke=\"\{stroke_color}\" stroke-width=\"2\" marker-end=\"url(#\{marker_id})\"/>",
      )
      buf.write_string(
        "<text x=\"\{mid_x}\" y=\"\{arc_y + 10}\" fill=\"\{label_color}\" font-family=\"monospace\" font-size=\"10\" text-anchor=\"middle\">\{escape_xml(truncate_label(e.reason, 26))}</text>",
      )
      non_adj_idx = non_adj_idx + 1
    }
  }
  // Draw stage boxes
  for st in graph.stages {
    let x = pad_x + st.index * (node_w + gap_x)
    let y = pad_y
    let is_target = st.index == target_idx
    let is_unused = contains_int(graph.unused_stages, st.index)
    let (fill, stroke, dash, badge) = if is_target {
      if target_idx == last_idx {
        ("#052e16", "#22c55e", "", "FINAL")
      } else {
        ("#052e16", "#22c55e", "", "TARGET")
      }
    } else if is_unused {
      ("#451a03", "#f59e0b", " stroke-dasharray=\"5,4\"", "UNUSED")
    } else {
      ("#1e293b", "#64748b", "", "STAGE \{st.index}")
    }
    let badge_color = if is_target {
      "#4ade80"
    } else if is_unused {
      "#fbbf24"
    } else {
      "#94a3b8"
    }
    let name = match st.alias_name {
      Some(a) => escape_xml(truncate_label(a, 18))
      None => "stage-\{st.index}"
    }
    let img = escape_xml(truncate_label(format_from_image(st.from_spec), 26))
    buf.write_string(
      "<rect x=\"\{x}\" y=\"\{y}\" width=\"\{node_w}\" height=\"\{node_h}\" rx=\"10\" fill=\"\{fill}\" stroke=\"\{stroke}\" stroke-width=\"2\"\{dash}/>",
    )
    buf.write_string(
      "<text x=\"\{x + 12}\" y=\"\{y + 20}\" fill=\"\{badge_color}\" font-family=\"monospace\" font-size=\"10\" font-weight=\"bold\">\{badge}</text>",
    )
    buf.write_string(
      "<text x=\"\{x + node_w - 12}\" y=\"\{y + 20}\" fill=\"#94a3b8\" font-family=\"monospace\" font-size=\"10\" text-anchor=\"end\">L\{st.span.start_line}</text>",
    )
    buf.write_string(
      "<text x=\"\{x + 12}\" y=\"\{y + 40}\" fill=\"#f8fafc\" font-family=\"system-ui,sans-serif\" font-size=\"13\" font-weight=\"bold\">\{name}</text>",
    )
    buf.write_string(
      "<text x=\"\{x + 12}\" y=\"\{y + 56}\" fill=\"#cbd5e1\" font-family=\"monospace\" font-size=\"11\">\{img}</text>",
    )
  }
  buf.write_string("</svg>")
  buf.to_string()
}
