///|
test "CRLF line endings and Windows drive WORKDIR parse cleanly" {
  let src = "FROM alpine:3.20\r\nWORKDIR C:\\app\r\nUSER 10001\r\nHEALTHCHECK NONE\r\nCMD [\"/app/run\"]\r\n"
  let res = lint(src, source_name="Windows.Dockerfile")
  assert_eq(res.diagnostics.length(), 0)
  assert_eq(res.score, 100)
}

///|
test "BuildKit cache mounts and PIP_NO_CACHE_DIR avoid false positives" {
  let src =
    #|# syntax=docker/dockerfile:1.7
    #|FROM python:3.12-slim
    #|ENV PIP_NO_CACHE_DIR=1
    #|WORKDIR /app
    #|COPY requirements.txt ./
    #|RUN --mount=type=cache,target=/var/cache/apt \
    #|    apt-get update && apt-get install -y --no-install-recommends curl=8.5.0-1
    #|RUN pip install -r requirements.txt
    #|COPY . .
    #|USER 10001
    #|HEALTHCHECK --interval=30s --timeout=3s CMD ["python", "-c", "print('ok')"]
    #|CMD ["python", "main.py"]
  let res = lint(src)
  for d in res.diagnostics {
    assert_true(d.rule_id != "MDL010")
    assert_true(d.rule_id != "MDL013")
    assert_true(d.rule_id != "MDL015")
    assert_true(d.rule_id != "MDL001")
    assert_true(d.rule_id != "MDL007")
  }
}

///|
test "SHELL pipefail suppresses MDL027 for subsequent piped RUN instructions" {
  let src =
    #|FROM debian:12-slim
    #|SHELL ["/bin/bash", "-o", "pipefail", "-c"]
    #|WORKDIR /app
    #|RUN echo hello | grep hello
    #|USER 10001
    #|HEALTHCHECK NONE
    #|CMD ["/bin/true"]
  let res = lint(src)
  assert_eq(res.diagnostics.length(), 0)
}

///|
test "ADD local tar.gz archive and external COPY --from image are allowed" {
  let src =
    #|FROM alpine:3.20
    #|WORKDIR /app
    #|ADD release.tar.gz /app/
    #|COPY --from=ghcr.io/org/tool:1.0 /usr/bin/tool /usr/local/bin/tool
    #|USER 10001
    #|HEALTHCHECK NONE
    #|CMD ["/usr/local/bin/tool"]
  let res = lint(src)
  assert_eq(res.diagnostics.length(), 0)
}

///|
test "safe secret path suffixes like API_KEY_FILE do not trigger MDL002" {
  let src =
    #|FROM alpine:3.20
    #|ENV API_KEY_FILE=/run/secrets/api_key
    #|ENV PUBLIC_TOKEN_TTL=3600
    #|ENV DB_PASSWORD=$RUNTIME_DB_PASS
    #|WORKDIR /app
    #|USER 10001
    #|HEALTHCHECK NONE
    #|CMD ["/bin/true"]
  let res = lint(src)
  assert_eq(res.diagnostics.length(), 0)
}

///|
test "unknown instruction reports MDL000 parse error without crashing" {
  let src =
    #|FROM alpine:3.20
    #|FOOBAR something wrong
    #|USER 10001
    #|HEALTHCHECK NONE
  let res = lint(src)
  let mut saw_unknown = false
  for d in res.diagnostics {
    if d.rule_id == "MDL000" {
      saw_unknown = true
    }
  }
  assert_true(saw_unknown)
}

///|
test "autofix handles quoted semicolon in CMD nginx cleanly" {
  let src =
    #|FROM nginx:1.27-alpine
    #|USER 101
    #|HEALTHCHECK NONE
    #|CMD nginx -g "daemon off;"
  let fix = autofix(src)
  assert_true(
    fix.fixed_source.contains("CMD [\"nginx\", \"-g\", \"daemon off;\"]"),
  )
  let after = lint(fix.fixed_source)
  assert_eq(after.diagnostics.length(), 0)
}

///|
test "autofix is idempotent on already fixed Dockerfiles" {
  let (_, src) = demo_dockerfile("node")
  let fix1 = autofix(src)
  let fix2 = autofix(fix1.fixed_source)
  assert_eq(fix1.fixed_source, fix2.fixed_source)
  assert_eq(fix2.applied.length(), 0)
}

///|
test "empty and comment-only Dockerfiles do not crash any pipeline stage" {
  for src in ["", "   \n\n", "# only comments\n# line 2\n"] {
    let res = lint(src, source_name="Empty.Dockerfile")
    assert_eq(res.graph.stages.length(), 0)
    assert_eq(res.diagnostics.length(), 0)
    assert_eq(res.score, 100)
    assert_true(render_dag_svg(res.graph).contains("<svg"))
    assert_true(format_json(res).contains("\"score\": 100"))
    assert_true(format_sarif(res).contains("\"version\": \"2.1.0\""))
    assert_eq(autofix(src).applied.length(), 0)
  }
}

///|
test "numeric COPY --from=0 and ARG-interpolated FROM work cleanly" {
  let src =
    #|ARG BASE_IMG=golang:1.23-alpine
    #|FROM ${BASE_IMG}
    #|WORKDIR /src
    #|COPY go.mod go.sum ./
    #|RUN go mod download
    #|COPY . .
    #|RUN go build -o /out/app .
    #|
    #|FROM gcr.io/distroless/static-debian12:nonroot
    #|COPY --from=0 /out/app /app
    #|ENTRYPOINT ["/app"]
  let res = lint(src)
  assert_eq(res.graph.stages.length(), 2)
  assert_eq(res.graph.edges.length(), 1)
  assert_eq(res.graph.unused_stages.length(), 0)
  assert_eq(res.diagnostics.length(), 0)
  assert_eq(res.score, 100)
}

///|
test "special characters in messages and filenames escape cleanly in JSON and SARIF" {
  let src =
    #|FROM alpine:3.20
    #|MAINTAINER Dev "Quote" \Backslash
    #|USER 10001
    #|HEALTHCHECK NONE
  let res = lint(src, source_name="dir\\sub\"file.Dockerfile")
  let j = format_json(res)
  let s = format_sarif(res)
  assert_true(j.contains("dir\\\\sub\\\"file.Dockerfile"))
  assert_true(s.contains("dir\\\\sub\\\"file.Dockerfile"))
}
