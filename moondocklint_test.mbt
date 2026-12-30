///|
test "end-to-end lint on built-in good Go multi-stage Dockerfile scores 100 Grade A" {
  let (name, src) = @moondocklint.demo_dockerfile("good")
  let res = @moondocklint.lint(src, source_name=name)
  assert_eq(res.diagnostics.length(), 0)
  assert_eq(res.score, 100)
  assert_eq(res.grade, "A")
  assert_eq(res.graph.stages.length(), 2)
  assert_eq(res.graph.edges.length(), 1)
  assert_eq(res.graph.unused_stages.length(), 0)
}

///|
test "end-to-end lint on bad Node Dockerfile detects security, cache, and style issues" {
  let (name, src) = @moondocklint.demo_dockerfile("node")
  let res = @moondocklint.lint(src, source_name=name)
  assert_true(res.diagnostics.length() >= 8)
  assert_true(res.score < 50)

  let fix = @moondocklint.autofix(src, source_name=name)
  assert_true(fix.applied.length() >= 4)
  let after = @moondocklint.lint(fix.fixed_source, source_name=name)
  assert_true(after.score > res.score)
}

///|
test "end-to-end lint on bad multi-stage Dockerfile detects unused stage and cache busting" {
  let (name, src) = @moondocklint.demo_dockerfile("multistage")
  let res = @moondocklint.lint(src, source_name=name)
  assert_eq(res.graph.stages.length(), 4)
  assert_eq(res.graph.unused_stages, [1])

  let mut saw_unused = false
  let mut saw_cache_bust = false
  let mut saw_copy_slash = false
  for d in res.diagnostics {
    if d.rule_id == "MDL019" {
      saw_unused = true
    }
    if d.rule_id == "MDL010" {
      saw_cache_bust = true
    }
    if d.rule_id == "MDL030" {
      saw_copy_slash = true
    }
  }
  assert_true(saw_unused)
  assert_true(saw_cache_bust)
  assert_true(saw_copy_slash)
}

///|
test "end-to-end lint with custom config filters ignored rules and min severity" {
  let (name, src) = @moondocklint.demo_dockerfile("python")
  let cfg : @ast.LintConfig = {
    ignored_rules: ["MDL002", "DL3007"],
    min_severity: @ast.Severity::Error,
    strict_pinning: false,
  }
  let res = @moondocklint.lint_with_config(src, cfg, source_name=name)
  for d in res.diagnostics {
    assert_eq(d.severity, @ast.Severity::Error)
    assert_true(d.rule_id != "MDL002")
    assert_true(d.rule_id != "MDL008")
  }
}

///|
test "rule catalog exposes all 40 rules and valid JSON" {
  let catalog = @moondocklint.all_rules()
  assert_eq(catalog.length(), 40)
  let json = @moondocklint.format_rules_json()
  assert_true(json.contains("MDL001"))
  assert_true(json.contains("MDL040"))
}

///|
test "end-to-end lint_with_policy parses JSON config and dockerignore cleanly" {
  let cfg_json =
    #|{
    #|  "trusted_registries": ["golang:", "gcr.io/distroless/"],
    #|  "required_labels": ["org.opencontainers.image.title"]
    #|}
  let base = match @moondocklint.parse_policy_json(cfg_json) {
    Ok(p) => p
    Err(e) => fail("unexpected error: \{e}")
  }
  let policy : @ast.LintPolicy = { ..base, dockerignore: Some(".git\n.env\n"), }
  let (name, src) = @moondocklint.demo_dockerfile("good")
  let res = @moondocklint.lint_with_policy(src, policy, source_name=name)
  assert_eq(res.diagnostics.length(), 0)
  assert_eq(res.score, 100)
}

///|
test "buildkit demo showcases RUN --mount bind edges, multi-heredoc, and target switching" {
  let (name, src) = @moondocklint.demo_dockerfile("buildkit")
  let res = @moondocklint.lint(src, source_name=name)
  // Stage 0 (tools) is reached via RUN --mount=type=bind,from=tools; only dev (stage 1) is unused
  assert_eq(res.graph.stages.length(), 3)
  assert_eq(res.graph.edges.length(), 1)
  assert_eq(res.graph.unused_stages, [1])

  let mut saw_mdl033 = false
  let mut saw_mdl034 = false
  let mut saw_mdl035 = false
  let mut saw_mdl036 = false
  for d in res.diagnostics {
    if d.rule_id == "MDL033" {
      saw_mdl033 = true
    }
    if d.rule_id == "MDL034" {
      saw_mdl034 = true
    }
    if d.rule_id == "MDL035" {
      saw_mdl035 = true
    }
    if d.rule_id == "MDL036" {
      saw_mdl036 = true
    }
  }
  assert_true(saw_mdl033)
  assert_true(saw_mdl034)
  assert_true(saw_mdl035)
  assert_true(saw_mdl036)

  // Targeting `dev` marks `tools` and `runtime` unused instead
  let dev_res = @moondocklint.lint(
    src,
    source_name=name,
    target_stage=Some("dev"),
  )
  assert_eq(dev_res.graph.target_stage, Some(1))
  assert_eq(dev_res.graph.unused_stages, [0, 2])
  assert_true(@moondocklint.format_github(dev_res).contains("::error "))
}
