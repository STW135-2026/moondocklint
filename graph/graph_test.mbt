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
