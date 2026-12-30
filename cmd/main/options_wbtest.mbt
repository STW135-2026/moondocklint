///|
test "parse_options handles help, version, rules, and valid flags" {
  assert_true(parse_options(["moondocklint"]) is Ok(ShowHelp))
  assert_true(parse_options(["moondocklint", "--help"]) is Ok(ShowHelp))
  assert_true(parse_options(["moondocklint", "-v"]) is Ok(ShowVersion))
  assert_true(parse_options(["moondocklint", "--rules"]) is Ok(ShowRules))

  match
    parse_options([
      "moondocklint", "examples/good_go.Dockerfile", "-", "--format", "github", "--graph",
      "mermaid", "--target", "dev", "-o", "out.txt", "--config", "examples/policy.moondocklint.json",
      "--dockerignore", "examples/sample.dockerignore", "--trusted-registry", "ghcr.io/,golang:",
      "--require-label", "org.opencontainers.image.source", "--ignore", "MDL001,DL3007",
      "--min-severity", "warning", "--fail-on", "info", "--no-color",
    ]) {
    Ok(Run(opts)) => {
      assert_eq(opts.target_files, ["examples/good_go.Dockerfile", "-"])
      assert_eq(opts.format, "github")
      assert_eq(opts.graph_mode, Some("mermaid"))
      assert_eq(opts.target_stage, Some("dev"))
      assert_eq(opts.output_file, Some("out.txt"))
      assert_eq(opts.config_file, Some("examples/policy.moondocklint.json"))
      assert_eq(opts.dockerignore_file, Some("examples/sample.dockerignore"))
      assert_eq(opts.trusted_registries, ["ghcr.io/", "golang:"])
      assert_eq(opts.required_labels, ["org.opencontainers.image.source"])
      assert_eq(opts.ignored_rules, ["MDL001", "DL3007"])
      assert_eq(opts.min_severity, @ast.Severity::Warning)
      assert_eq(opts.fail_on, "info")
      assert_eq(opts.use_color, false)
    }
    _ => fail("expected Ok(Run(...))")
  }
  assert_true(
    parse_options(["moondocklint", "--demo", "buildkit"]) is Ok(Run(_)),
  )
}

///|
test "parse_options rejects invalid flags, formats, severities, and missing target" {
  assert_true(parse_options(["moondocklint", "--unknown"]) is Err(_))
  assert_true(
    parse_options(["moondocklint", "--format", "xml", "Dockerfile"]) is Err(_),
  )
  assert_true(
    parse_options(["moondocklint", "--min-severity", "bogus", "Dockerfile"])
    is Err(_),
  )
  assert_true(
    parse_options(["moondocklint", "--fail-on", "always", "Dockerfile"])
    is Err(_),
  )
  assert_true(parse_options(["moondocklint", "--demo", "unknown"]) is Err(_))
  assert_true(parse_options(["moondocklint", "--no-color"]) is Err(_))
  assert_true(parse_options(["moondocklint", "--demo", "--write"]) is Err(_))
  assert_true(parse_options(["moondocklint", "--target"]) is Err(_))
  assert_true(parse_options(["moondocklint", "-o"]) is Err(_))
  assert_true(parse_options(["moondocklint", "--config"]) is Err(_))
  assert_true(parse_options(["moondocklint", "--dockerignore"]) is Err(_))
  assert_true(parse_options(["moondocklint", "-", "--write"]) is Err(_))
}
