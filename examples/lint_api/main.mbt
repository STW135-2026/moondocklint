///|
/// Minimal executable MoonBit library consumer example (mirroring Mooncakes usage).
/// Run with: `moon run examples/lint_api`
fn main {
  let (_, good_src) = @dock.demo_dockerfile("good")
  let good_res = @dock.lint(good_src, source_name="good_go.Dockerfile")

  let (_, multi_src) = @dock.demo_dockerfile("multistage")
  let multi_res = @dock.lint(multi_src, source_name="bad_multistage.Dockerfile")
  let fixed = @dock.autofix(multi_src, source_name="bad_multistage.Dockerfile")
  let after = @dock.lint(
    fixed.fixed_source,
    source_name="bad_multistage.Dockerfile",
  )

  println(
    "API example: good_go=\{good_res.score}/100 (Grade \{good_res.grade}), multistage=\{multi_res.score}->\{after.score}/100 (unused_stages=\{multi_res.graph.unused_stages.length()}, fixes=\{fixed.applied.length()})",
  )
}
