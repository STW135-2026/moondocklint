///|
test "parse image ref with registry port, tag, and digest" {
  let (img1, tag1, dig1) = @parser.parse_image_ref("node:20-alpine")
  assert_eq(img1, "node")
  assert_eq(tag1, Some("20-alpine"))
  assert_eq(dig1, None)

  let (img2, tag2, dig2) = @parser.parse_image_ref("localhost:5000/team/app")
  assert_eq(img2, "localhost:5000/team/app")
  assert_eq(tag2, None)
  assert_eq(dig2, None)

  let (img3, tag3, dig3) = @parser.parse_image_ref(
    "ghcr.io/org/svc:1.2.3@sha256:abcdef1234",
  )
  assert_eq(img3, "ghcr.io/org/svc")
  assert_eq(tag3, Some("1.2.3"))
  assert_eq(dig3, Some("sha256:abcdef1234"))
}

///|
test "parse directives, continuations, comments, and inline ignores" {
  let src =
    #|# syntax=docker/dockerfile:1.7
    #|# escape=\
    #|# moondocklint ignore=MDL008
    #|FROM node:latest AS builder
    #|WORKDIR /app
    #|RUN apt-get update && \
    #|    # install curl
    #|    apt-get install -y curl
    #|CMD ["node", "index.js"]
  let df = @parser.parse(src)
  assert_eq(df.directives.length(), 2)
  assert_eq(df.directives[0].name, "syntax")
  assert_eq(df.escape_char, '\\')
  assert_eq(df.instructions.length(), 4)
  assert_eq(df.instructions[0].ignored_rules, ["MDL008"])
  assert_eq(df.instructions[0].span, @ast.Span::single(4))
  assert_eq(df.instructions[2].span, @ast.Span::range(6, 8))
  match df.instructions[3].kind {
    @ast.InstructionKind::Cmd(@ast.CommandForm::Exec(args)) =>
      assert_eq(args, ["node", "index.js"])
    _ => fail("expected Exec CMD")
  }
}

///|
test "parse heredoc RUN and COPY" {
  let src =
    #|FROM alpine:3.20
    #|RUN <<EOF
    #|set -eu
    #|echo hello
    #|EOF
    #|COPY <<EOF /app/config.txt
    #|mode=prod
    #|EOF
  let df = @parser.parse(src)
  assert_eq(df.instructions.length(), 3)
  assert_eq(df.instructions[1].span, @ast.Span::range(2, 5))
  assert_eq(df.instructions[2].span, @ast.Span::range(6, 8))
  match df.instructions[2].kind {
    @ast.InstructionKind::Copy(spec) => {
      assert_eq(spec.is_heredoc, true)
      assert_eq(spec.dest, "/app/config.txt")
    }
    _ => fail("expected COPY heredoc")
  }
}

///|
test "parse ENV legacy vs modern and COPY flags" {
  let src =
    #|FROM alpine:3.20
    #|ENV LEGACY_KEY some value here
    #|ENV MODERN_A=1 MODERN_B="two words"
    #|COPY --from=builder --chown=app:app --link /dist /app/
  let df = @parser.parse(src)
  match df.instructions[1].kind {
    @ast.InstructionKind::Env(kvs, is_legacy) => {
      assert_eq(is_legacy, true)
      assert_eq(kvs.length(), 1)
      assert_eq(kvs[0].key, "LEGACY_KEY")
      assert_eq(kvs[0].value, Some("some value here"))
    }
    _ => fail("expected legacy ENV")
  }
  match df.instructions[2].kind {
    @ast.InstructionKind::Env(kvs, is_legacy) => {
      assert_eq(is_legacy, false)
      assert_eq(kvs.length(), 2)
      assert_eq(kvs[1].value, Some("two words"))
    }
    _ => fail("expected modern ENV")
  }
  match df.instructions[3].kind {
    @ast.InstructionKind::Copy(spec) => {
      assert_eq(spec.from_stage, Some("builder"))
      assert_eq(spec.chown, Some("app:app"))
      assert_eq(spec.link, true)
      assert_eq(spec.sources, ["/dist"])
      assert_eq(spec.dest, "/app/")
    }
    _ => fail("expected COPY with flags")
  }
}

///|
test "parse custom backtick escape directive" {
  let src =
    #|# escape=`
    #|FROM mcr.microsoft.com/windows/nanoserver:ltsc2022
    #|RUN echo hello `
    #|    world
  let df = @parser.parse(src)
  assert_eq(df.escape_char, '`')
  assert_eq(df.instructions.length(), 2)
  assert_eq(df.instructions[1].span, @ast.Span::range(3, 4))
}

///|
test "parse multiple BuildKit heredocs in single COPY without false errors" {
  let src =
    #|# syntax=docker/dockerfile:1.7
    #|FROM alpine:3.20
    #|COPY <<EOF1 <<EOF2 /app/
    #|first file
    #|EOF1
    #|second file
    #|EOF2
    #|USER 10001
  let df = @parser.parse(src)
  assert_eq(df.parse_warnings.length(), 0)
  assert_eq(df.instructions.length(), 3)
  assert_eq(df.instructions[1].span, @ast.Span::range(3, 7))
  match df.instructions[1].kind {
    @ast.InstructionKind::Copy(spec) => {
      assert_eq(spec.is_heredoc, true)
      assert_eq(spec.dest, "/app/")
    }
    _ => fail("expected COPY multi-heredoc")
  }
}

///|
test "unterminated heredoc and invalid escape directive emit MDL000 parse errors" {
  let src =
    #|# escape=X
    #|FROM alpine:3.20
    #|RUN <<EOF
    #|echo unclosed
  let df = @parser.parse(src)
  assert_eq(df.parse_warnings.length(), 2)
  assert_eq(df.parse_warnings[0].rule_id, "MDL000")
  assert_true(df.parse_warnings[0].message.contains("escape"))
  assert_eq(df.parse_warnings[1].rule_id, "MDL000")
  assert_true(df.parse_warnings[1].message.contains("Unterminated"))
}

///|
test "parse_exec_array rejects trailing comma JSON arrays" {
  assert_eq(
    @parser.parse_exec_array("[\"node\", \"app.js\"]"),
    Some(["node", "app.js"]),
  )
  assert_eq(@parser.parse_exec_array("[\"node\", \"app.js\",]"), None)
}

///|
test "parse_dockerignore handles comments, globs, ** wildcards, and ! negation" {
  let content =
    #|# Ignore git and env files
    #|.git/
    #|.env*
    #|!.env.example
    #|**/*.pem
    #|node_modules
  let di = @parser.parse_dockerignore(content)
  assert_eq(di.rules.length(), 5)
  assert_true(di.is_ignored(".git"))
  assert_true(di.is_ignored(".git/config"))
  assert_true(di.is_ignored(".env"))
  assert_true(di.is_ignored(".env.local"))
  assert_false(di.is_ignored(".env.example"))
  assert_true(di.is_ignored("certs/prod/server.pem"))
  assert_true(di.is_ignored("node_modules/pkg/index.js"))
  assert_false(di.is_ignored("src/main.mbt"))
}

///|
test "parse_policy_json parses valid config and rejects malformed or unknown fields" {
  let valid =
    #|{
    #|  "ignore": ["MDL007", "DL3008"],
    #|  "min_severity": "warning",
    #|  "strict_pinning": true,
    #|  "fail_on": "warning",
    #|  "target_stage": "runtime",
    #|  "trusted_registries": ["ghcr.io/org/", "gcr.io/distroless/"],
    #|  "required_labels": ["org.opencontainers.image.source"]
    #|}
  match @parser.parse_policy_json(valid) {
    Ok(p) => {
      assert_eq(p.config.ignored_rules, ["MDL007", "DL3008"])
      assert_eq(p.config.min_severity, @ast.Severity::Warning)
      assert_eq(p.config.strict_pinning, true)
      assert_eq(p.fail_on, Some("warning"))
      assert_eq(p.target_stage, Some("runtime"))
      assert_eq(p.trusted_registries, ["ghcr.io/org/", "gcr.io/distroless/"])
      assert_eq(p.required_labels, ["org.opencontainers.image.source"])
    }
    Err(e) => fail("unexpected config error: \{e}")
  }

  assert_true(@parser.parse_policy_json("{\"unknown\": true}") is Err(_))
  assert_true(
    @parser.parse_policy_json("{\"min_severity\": \"bogus\"}") is Err(_),
  )
  assert_true(@parser.parse_policy_json("not json") is Err(_))
}
