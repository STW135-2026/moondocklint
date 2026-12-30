///|
fn lint_ids(src : String) -> Array[String] {
  let df = @parser.parse(src)
  let g = @graph.analyze(df)
  let diags = @rules.check(df, g, @ast.LintConfig::default())
  let ids : Array[String] = []
  for d in diags {
    ids.push(d.rule_id)
  }
  ids
}

///|
fn has_id(ids : Array[String], target : String) -> Bool {
  for id in ids {
    if id == target {
      return true
    }
  }
  false
}

///|
test "security rules MDL001-MDL009 detect issues accurately" {
  let src =
    #|FROM ubuntu:latest
    #|ENV DB_PASSWORD=supersecret123
    #|ADD app.py /app/
    #|RUN curl -sSL https://example.com/install.sh | bash
    #|RUN sudo apt-get update
    #|RUN chmod 777 /app
    #|EXPOSE 22 99999
  let ids = lint_ids(src)
  assert_true(has_id(ids, "MDL001")) // runs as root
  assert_true(has_id(ids, "MDL002")) // hardcoded secret
  assert_true(has_id(ids, "MDL003")) // ADD local file
  assert_true(has_id(ids, "MDL004")) // curl | bash
  assert_true(has_id(ids, "MDL005")) // sudo
  assert_true(has_id(ids, "MDL006")) // chmod 777
  assert_true(has_id(ids, "MDL007")) // missing healthcheck
  assert_true(has_id(ids, "MDL008")) // ubuntu:latest
  assert_true(has_id(ids, "MDL009")) // expose 22 / 99999
}

///|
test "cache and performance rules MDL010-MDL018 detect issues accurately" {
  let src =
    #|FROM node:20-bookworm
    #|WORKDIR /app
    #|COPY . .
    #|RUN npm install
    #|RUN apt-get update
    #|RUN apt-get install -y curl
    #|RUN apk add git
    #|RUN pip install flask
    #|RUN yum install -y jq
  let ids = lint_ids(src)
  assert_true(has_id(ids, "MDL010")) // COPY . . before npm install
  assert_true(has_id(ids, "MDL011")) // standalone apt-get update
  assert_true(has_id(ids, "MDL012")) // missing --no-install-recommends
  assert_true(has_id(ids, "MDL013")) // missing rm -rf /var/lib/apt/lists/*
  assert_true(has_id(ids, "MDL014")) // apk add without --no-cache
  assert_true(has_id(ids, "MDL015")) // pip without --no-cache-dir
  assert_true(has_id(ids, "MDL016")) // npm install vs npm ci
  assert_true(has_id(ids, "MDL017")) // consecutive RUN
  assert_true(has_id(ids, "MDL018")) // yum without clean all
}

///|
test "manifest-first COPY avoids false positive on MDL010" {
  let src =
    #|FROM node:20-alpine
    #|WORKDIR /app
    #|COPY package.json package-lock.json ./
    #|RUN npm ci
    #|COPY . .
    #|USER node
    #|HEALTHCHECK NONE
    #|CMD ["node", "server.js"]
  let ids = lint_ids(src)
  assert_false(has_id(ids, "MDL010"))
  assert_false(has_id(ids, "MDL001"))
  assert_false(has_id(ids, "MDL007"))
  assert_false(has_id(ids, "MDL016"))
  assert_eq(ids.length(), 0)
}

///|
test "reliability and style rules MDL019-MDL032 detect issues accurately" {
  let src =
    #|from alpine:3.20 AS unused_stage
    #|RUN echo hi
    #|
    #|FROM alpine:3.20 AS app
    #|MAINTAINER Dev <dev@example.com>
    #|ENV MODE production
    #|WORKDIR app/sub
    #|COPY a.txt b.txt /dest
    #|COPY --from=99 /x /y
    #|RUN cd /tmp && echo ok | grep ok
    #|RUN apk add --no-cache curl
    #|CMD node index.js
    #|CMD node other.js
    #|ENTRYPOINT /bin/sh
    #|ENTRYPOINT /bin/ash
    #|USER 10001
    #|HEALTHCHECK NONE
  let ids = lint_ids(src)
  assert_true(has_id(ids, "MDL019")) // unused stage
  assert_true(has_id(ids, "MDL021")) // invalid --from=99
  assert_true(has_id(ids, "MDL022")) // cd in RUN
  assert_true(has_id(ids, "MDL023")) // relative WORKDIR
  assert_true(has_id(ids, "MDL024")) // duplicate CMD
  assert_true(has_id(ids, "MDL025")) // duplicate ENTRYPOINT
  assert_true(has_id(ids, "MDL026")) // shell form CMD/ENTRYPOINT
  assert_true(has_id(ids, "MDL027")) // pipe without pipefail
  assert_true(has_id(ids, "MDL028")) // MAINTAINER
  assert_true(has_id(ids, "MDL029")) // legacy ENV
  assert_true(has_id(ids, "MDL030")) // multi-source COPY without /
  assert_true(has_id(ids, "MDL031")) // lowercase `from`
  assert_true(has_id(ids, "MDL032")) // unpinned curl in apk add
}

///|
test "inline moondocklint and hadolint ignore comments suppress rules" {
  let src =
    #|# hadolint ignore=DL3007
    #|# moondocklint ignore=MDL001,MDL007
    #|FROM node:latest
    #|WORKDIR /app
    #|# moondocklint ignore=MDL026
    #|CMD node server.js
  let ids = lint_ids(src)
  assert_false(has_id(ids, "MDL008"))
  assert_false(has_id(ids, "MDL001"))
  assert_false(has_id(ids, "MDL007"))
  assert_false(has_id(ids, "MDL026"))
  assert_eq(ids.length(), 0)
}

///|
test "autofix fixes safe rules and reduces diagnostics" {
  let src =
    #|from alpine:3.20
    #|MAINTAINER Alice <alice@example.com>
    #|ENV APP_ENV prod mode
    #|WORKDIR /app
    #|ADD app.js /app/
    #|COPY a.txt b.txt /app
    #|RUN apk add curl=8.9.0-r0
    #|USER 10001
    #|HEALTHCHECK NONE
    #|CMD node app.js
  let df = @parser.parse(src)
  let fixed = @rules.autofix(df)
  assert_true(fixed.applied.length() >= 6)
  assert_true(fixed.fixed_source.contains("FROM alpine:3.20"))
  assert_true(
    fixed.fixed_source.contains(
      "LABEL org.opencontainers.image.authors=\"Alice <alice@example.com>\"",
    ),
  )
  assert_true(fixed.fixed_source.contains("ENV APP_ENV=\"prod mode\""))
  assert_true(fixed.fixed_source.contains("COPY app.js /app/"))
  assert_true(fixed.fixed_source.contains("COPY a.txt b.txt /app/"))
  assert_true(fixed.fixed_source.contains("apk add --no-cache curl=8.9.0-r0"))
  assert_true(fixed.fixed_source.contains("CMD [\"node\", \"app.js\"]"))

  // Re-linting the fixed Dockerfile should have 0 issues!
  let after_ids = lint_ids(fixed.fixed_source)
  assert_eq(after_ids.length(), 0)
}

///|
test "distroless nonroot and scratch base images pass cleanly" {
  let src =
    #|FROM golang:1.23-alpine AS builder
    #|WORKDIR /src
    #|COPY go.mod go.sum ./
    #|RUN go mod download
    #|COPY . .
    #|RUN go build -o /out/server ./cmd/server
    #|
    #|FROM gcr.io/distroless/static-debian12:nonroot
    #|COPY --from=builder /out/server /server
    #|ENTRYPOINT ["/server"]
  let ids = lint_ids(src)
  assert_eq(ids.length(), 0)
}

///|
test "new rules MDL033-MDL036 detect apt-y, undefined FROM ARG, sensitive COPY, and upgrades" {
  let src =
    #|FROM ${UNDECLARED_BASE}:1.0 AS app
    #|WORKDIR /app
    #|COPY .env /app/.env
    #|COPY id_rsa /root/.ssh/id_rsa
    #|RUN apt-get update && apt-get upgrade -y && apt-get install --no-install-recommends curl=8.5.0-1 && rm -rf /var/lib/apt/lists/*
    #|USER 10001
    #|HEALTHCHECK NONE
    #|CMD ["/bin/true"]
  let ids = lint_ids(src)
  assert_true(has_id(ids, "MDL033")) // apt-get install missing -y
  assert_true(has_id(ids, "MDL034")) // undefined global ARG in FROM
  assert_true(has_id(ids, "MDL035")) // COPY .env and id_rsa
  assert_true(has_id(ids, "MDL036")) // apt-get upgrade
}

///|
test "global ARG, BuildKit platform args, and .env.example avoid MDL034/MDL035 false positives" {
  let src =
    #|ARG BASE_IMAGE=alpine:3.20
    #|FROM --platform=$BUILDPLATFORM ${BASE_IMAGE} AS runtime
    #|WORKDIR /app
    #|COPY .env.example /app/.env.example
    #|COPY id_ed25519.pub /app/key.pub
    #|USER 10001
    #|HEALTHCHECK NONE
    #|CMD ["/bin/true"]
  let ids = lint_ids(src)
  assert_false(has_id(ids, "MDL034"))
  assert_false(has_id(ids, "MDL035"))
  assert_eq(ids.length(), 0)
}

///|
test "inter-stage inheritance preserves USER, HEALTHCHECK, PIP_NO_CACHE_DIR, and SHELL pipefail" {
  let src =
    #|FROM python:3.12-slim AS base
    #|ENV PIP_NO_CACHE_DIR=1
    #|SHELL ["/bin/bash", "-o", "pipefail", "-c"]
    #|WORKDIR /app
    #|USER 10001
    #|HEALTHCHECK NONE
    #|
    #|FROM base AS app
    #|COPY requirements.txt ./
    #|RUN pip install -r requirements.txt
    #|COPY app.py ./
    #|RUN echo ok | grep ok
    #|CMD ["python", "-V"]
  let ids = lint_ids(src)
  assert_false(has_id(ids, "MDL001"))
  assert_false(has_id(ids, "MDL007"))
  assert_false(has_id(ids, "MDL015"))
  assert_false(has_id(ids, "MDL027"))
  assert_eq(ids.length(), 0)
}

///|
test "MDL005 ignores sudo in command arguments and MDL002 catches credential literals" {
  let safe_sudo =
    #|FROM alpine:3.20
    #|WORKDIR /app
    #|RUN echo "never use sudo here"
    #|USER 10001
    #|HEALTHCHECK NONE
    #|CMD ["/bin/true"]
  assert_false(has_id(lint_ids(safe_sudo), "MDL005"))
  assert_eq(lint_ids(safe_sudo).length(), 0)

  let leaked =
    #|FROM alpine:3.20
    #|ENV CONN_URI=postgres://admin:supersecret@db.internal:5432/prod
    #|ENV GH_VAL=ghp_1234567890abcdef1234567890abcdef1234
    #|RUN FOO=1 sudo id
    #|USER 10001
    #|HEALTHCHECK NONE
  let ids = lint_ids(leaked)
  assert_true(has_id(ids, "MDL002"))
  assert_true(has_id(ids, "MDL005"))
}

///|
test "autofix fixes MDL033 + MDL012 together and respects PIP_NO_CACHE_DIR=1" {
  let src =
    #|FROM debian:12-slim
    #|ENV PIP_NO_CACHE_DIR=1
    #|WORKDIR /app
    #|RUN apt-get update && apt-get install curl=8.5.0-1 && rm -rf /var/lib/apt/lists/*
    #|RUN pip install flask==3.0.0
    #|COPY a.txt b.txt /app   
    #|USER 10001
    #|HEALTHCHECK NONE
    #|CMD ["/bin/true"]
  let df = @parser.parse(src)
  let fix1 = @rules.autofix(df)
  assert_true(
    fix1.fixed_source.contains(
      "apt-get install -y --no-install-recommends curl=8.5.0-1",
    ),
  )
  // Must NOT add redundant --no-cache-dir when ENV PIP_NO_CACHE_DIR=1 is set
  assert_false(fix1.fixed_source.contains("--no-cache-dir"))
  assert_true(fix1.fixed_source.contains("COPY a.txt b.txt /app/"))

  let fix2 = @rules.autofix(@parser.parse(fix1.fixed_source))
  assert_eq(fix1.fixed_source, fix2.fixed_source)
  assert_eq(fix2.applied.length(), 0)
}

///|
test "MDL040 detects unstable apt CLI and autofix upgrades apt + -y + recommends + rm apt lists idempotently" {
  let src =
    #|FROM debian:12-slim
    #|WORKDIR /app
    #|RUN apt update && apt install curl=8.5.0-1
    #|USER 10001
    #|HEALTHCHECK NONE
    #|CMD ["/bin/true"]
  let ids = lint_ids(src)
  assert_true(has_id(ids, "MDL040"))
  assert_true(has_id(ids, "MDL033"))
  assert_true(has_id(ids, "MDL012"))
  assert_true(has_id(ids, "MDL013"))

  let fix1 = @rules.autofix(@parser.parse(src))
  assert_true(
    fix1.fixed_source.contains(
      "RUN apt-get update && apt-get install -y --no-install-recommends curl=8.5.0-1 && rm -rf /var/lib/apt/lists/*",
    ),
  )
  assert_eq(lint_ids(fix1.fixed_source).length(), 0)

  let fix2 = @rules.autofix(@parser.parse(fix1.fixed_source))
  assert_eq(fix1.fixed_source, fix2.fixed_source)
  assert_eq(fix2.applied.length(), 0)
}

///|
test "policy rules MDL037-MDL039 enforce .dockerignore, trusted registries, and inherited OCI labels" {
  let src =
    #|FROM golang:1.23-alpine AS builder
    #|WORKDIR /src
    #|COPY go.mod go.sum ./
    #|RUN go mod download
    #|COPY . .
    #|RUN go build -o /out/app .
    #|
    #|FROM ubuntu:24.04 AS base
    #|LABEL org.opencontainers.image.source="https://example.com/repo"
    #|USER 10001
    #|HEALTHCHECK NONE
    #|
    #|FROM base AS runtime
    #|COPY --from=builder /out/app /app
    #|CMD ["/app"]
  let df = @parser.parse(src)
  let g = @graph.analyze(df)
  let policy : @ast.LintPolicy = {
    config: @ast.LintConfig::default(),
    target_stage: None,
    fail_on: None,
    trusted_registries: ["golang:"],
    required_labels: [
      "org.opencontainers.image.source", "org.opencontainers.image.version",
    ],
    dockerignore: Some("node_modules/\n"),
  }
  let diags = @rules.check_with_policy(df, g, policy)
  let ids : Array[String] = []
  for d in diags {
    ids.push(d.rule_id)
  }
  // COPY . . with .dockerignore missing .git/.env -> MDL037
  assert_true(has_id(ids, "MDL037"))
  // ubuntu:24.04 not in trusted_registries ["golang:"] -> MDL038 (local stage `base` is allowed)
  assert_true(has_id(ids, "MDL038"))
  // `source` is inherited from `base`, only `version` is missing -> exactly 1 MDL039
  let mut mdl039_count = 0
  for d in diags {
    if d.rule_id == "MDL039" {
      mdl039_count = mdl039_count + 1
      assert_true(d.message.contains("org.opencontainers.image.version"))
    }
  }
  assert_eq(mdl039_count, 1)

  // Adding .git and .env to .dockerignore clears MDL037
  let clean_di_policy : @ast.LintPolicy = {
    ..policy,
    dockerignore: Some(".git/\n.env*\n"),
  }
  let diags2 = @rules.check_with_policy(df, g, clean_di_policy)
  for d in diags2 {
    assert_true(d.rule_id != "MDL037")
  }
}
