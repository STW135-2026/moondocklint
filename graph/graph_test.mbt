///|
test "analyze multi-stage DAG detects edges and unused stage" {
  let src =
    #|FROM node:20-alpine AS deps
    #|WORKDIR /app
    #|COPY package.json ./
    #|
    #|FROM node:20-alpine AS unused_debug
    #|RUN echo debug
    #|
    #|FROM deps AS builder
    #|COPY . .
    #|RUN npm run build
    #|
    #|FROM nginx:1.27-alpine AS runtime
    #|COPY --from=builder /app/dist /usr/share/nginx/html
  let df = @parser.parse(src)
  let g = @graph.analyze(df)
  assert_eq(g.stages.length(), 4)
  assert_eq(g.edges.length(), 2)
  assert_eq(g.unused_stages, [1])
  assert_eq(g.duplicate_aliases.length(), 0)
  assert_eq(g.invalid_from_refs.length(), 0)

  let mermaid = @graph.render_mermaid(g)
  assert_true(mermaid.contains("S0 -->|\"FROM deps\"| S2"))
  assert_true(mermaid.contains("S2 -->|\"COPY --from=builder\"| S3"))
  assert_true(mermaid.contains("unused"))

  let svg = @graph.render_svg(g)
  assert_true(svg.contains("<svg"))
  assert_true(svg.contains("UNUSED"))
  assert_true(svg.contains("FINAL"))
}

///|
test "analyze detects duplicate stage alias and invalid forward reference" {
  let src =
    #|FROM alpine:3.20 AS build
    #|COPY --from=2 /out /app/
    #|
    #|FROM alpine:3.20 AS build
    #|RUN echo duplicate
  let df = @parser.parse(src)
  let g = @graph.analyze(df)
  assert_eq(g.duplicate_aliases.length(), 1)
  assert_eq(g.invalid_from_refs.length(), 1)
}

///|
test "analyze tracks RUN --mount=...,from=<stage> edges and validates bad mount refs" {
  let src =
    #|FROM golang:1.23-alpine AS builder
    #|RUN echo build
    #|
    #|FROM alpine:3.20 AS runtime
    #|RUN --mount=type=bind,from=builder,source=/out,target=/mnt cp /mnt/app /app
    #|RUN --mount=type=bind,from=missing_stage,source=/x,target=/y true
  let df = @parser.parse(src)
  let g = @graph.analyze(df)
  assert_eq(g.edges.length(), 1)
  assert_eq(g.edges[0].provider_stage, 0)
  assert_eq(g.edges[0].consumer_stage, 1)
  assert_true(g.edges[0].reason.contains("RUN --mount(from=builder)"))
  assert_eq(g.unused_stages.length(), 0)
  assert_eq(g.invalid_from_refs.length(), 1)

  let svg = @graph.render_svg(g)
  assert_true(svg.contains("arrow-mount"))
}

///|
test "analyze with target_stage computes reachability for earlier target" {
  let src =
    #|FROM node:20-alpine AS base
    #|WORKDIR /app
    #|
    #|FROM base AS dev
    #|RUN echo dev
    #|
    #|FROM base AS prod
    #|RUN echo prod
  let df = @parser.parse(src)
  let g_dev = @graph.analyze(df, target_stage=Some("dev"))
  assert_eq(g_dev.target_stage, Some(1))
  assert_eq(g_dev.unused_stages, [2])
  assert_eq(@graph.find_stage_index(g_dev, "DEV"), Some(1))
  assert_eq(@graph.find_stage_index(g_dev, "0"), Some(0))
  assert_eq(@graph.find_stage_index(g_dev, "nonexistent"), None)

  assert_true(@graph.render_ascii(g_dev).contains("[TARGET]"))
  assert_true(@graph.render_mermaid(g_dev).contains("(target)"))
  assert_true(@graph.render_svg(g_dev).contains("TARGET"))
}
