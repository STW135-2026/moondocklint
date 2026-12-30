///|
/// Run all enabled lint rules on a parsed Dockerfile and stage graph.
pub fn check(
  df : @ast.Dockerfile,
  graph : @ast.StageGraph,
  config : @ast.LintConfig,
) -> Array[@ast.Diagnostic] {
  check_with_policy(df, graph, {
    config,
    target_stage: None,
    fail_on: None,
    trusted_registries: [],
    required_labels: [],
    dockerignore: None,
  })
}

///|
/// Run all enabled lint rules including `.dockerignore` and enterprise policy rules.
pub fn check_with_policy(
  df : @ast.Dockerfile,
  graph : @ast.StageGraph,
  policy : @ast.LintPolicy,
) -> Array[@ast.Diagnostic] {
  let config = policy.config
  let raw : Array[@ast.Diagnostic] = []
  for pw in df.parse_warnings {
    raw.push(pw)
  }
  run_security_rules(df, graph, raw)
  run_cache_rules(graph, raw)
  run_reliability_and_style_rules(df, graph, config.strict_pinning, raw)
  run_policy_rules(df, graph, policy, raw)

  // Filter according to user LintConfig (also supporting Hadolint alias names in config.ignored_rules)
  let filtered : Array[@ast.Diagnostic] = []
  for d in raw {
    let mut ignored_by_cfg = false
    for ign in config.ignored_rules {
      if normalize_rule_id(ign) == d.rule_id {
        ignored_by_cfg = true
        break
      }
    }
    if !ignored_by_cfg && d.severity.rank() >= config.min_severity.rank() {
      filtered.push(d)
    }
  }

  // Deterministic sort: start_line asc, severity rank desc, rule_id asc
  sort_diagnostics(filtered)
  filtered
}

///|
/// Simple in-place insertion sort for deterministic diagnostic ordering.
fn sort_diagnostics(diags : Array[@ast.Diagnostic]) -> Unit {
  let n = diags.length()
  for i = 1; i < n; i = i + 1 {
    let key = diags[i]
    let mut j = i - 1
    while j >= 0 && diag_gt(diags[j], key) {
      diags[j + 1] = diags[j]
      j = j - 1
    }
    diags[j + 1] = key
  }
}

///|
fn diag_gt(a : @ast.Diagnostic, b : @ast.Diagnostic) -> Bool {
  if a.span.start_line != b.span.start_line {
    return a.span.start_line > b.span.start_line
  }
  if a.severity.rank() != b.severity.rank() {
    return a.severity.rank() < b.severity.rank()
  }
  a.rule_id > b.rule_id
}

///|
/// Compute a Dockerfile health score (0-100) and letter grade (A-F).
/// Error: -15 pts, Warning: -7 pts, Info: -3 pts, Style: -1 pt.
pub fn compute_score(diagnostics : Array[@ast.Diagnostic]) -> (Int32, String) {
  let mut score = 100
  for d in diagnostics {
    let penalty = match d.severity {
      @ast.Severity::Error => 15
      @ast.Severity::Warning => 7
      @ast.Severity::Info => 3
      @ast.Severity::Style => 1
    }
    score = score - penalty
  }
  if score < 0 {
    score = 0
  }
  let grade = if score >= 90 {
    "A"
  } else if score >= 75 {
    "B"
  } else if score >= 60 {
    "C"
  } else if score >= 40 {
    "D"
  } else {
    "F"
  }
  (score, grade)
}
