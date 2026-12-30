///|
/// Lint a Dockerfile source string with the default configuration.
pub fn lint(
  source : String,
  source_name~ : String = "Dockerfile",
  target_stage~ : String? = None,
) -> @ast.LintResult {
  lint_with_config(
    source,
    @ast.LintConfig::default(),
    source_name~,
    target_stage~,
  )
}

///|
/// Lint a Dockerfile source string with a custom `LintConfig`.
pub fn lint_with_config(
  source : String,
  config : @ast.LintConfig,
  source_name~ : String = "Dockerfile",
  target_stage~ : String? = None,
) -> @ast.LintResult {
  lint_with_policy(
    source,
    {
      config,
      target_stage,
      fail_on: None,
      trusted_registries: [],
      required_labels: [],
      dockerignore: None,
    },
    source_name~,
  )
}

///|
/// Lint a Dockerfile source string with an extended `LintPolicy`
/// (including `.dockerignore` context checks, trusted registries, and required OCI labels).
pub fn lint_with_policy(
  source : String,
  policy : @ast.LintPolicy,
  source_name~ : String = "Dockerfile",
) -> @ast.LintResult {
  let df = @parser.parse(source, source_name~)
  let g = @graph.analyze(df, target_stage=policy.target_stage)
  let diags = @rules.check_with_policy(df, g, policy)
  let (score, grade) = @rules.compute_score(diags)
  { dockerfile: df, graph: g, diagnostics: diags, score, grade, }
}

///|
/// Parse a `.moondocklint.json` policy file into an `@ast.LintPolicy`.
pub fn parse_policy_json(source : String) -> Result[@ast.LintPolicy, String] {
  @parser.parse_policy_json(source)
}

///|
/// Parse a `.dockerignore` file for build-context exclusion matching.
pub fn parse_dockerignore(content : String) -> @parser.DockerignoreFile {
  @parser.parse_dockerignore(content)
}

///|
/// Run safe automatic fixes on a Dockerfile source string.
pub fn autofix(
  source : String,
  source_name~ : String = "Dockerfile",
) -> @rules.FixResult {
  let df = @parser.parse(source, source_name~)
  @rules.autofix(df)
}

///|
/// Parse and build the multi-stage dependency graph for a Dockerfile.
pub fn analyze_graph(
  source : String,
  source_name~ : String = "Dockerfile",
  target_stage~ : String? = None,
) -> @ast.StageGraph {
  @graph.analyze(@parser.parse(source, source_name~), target_stage~)
}

///|
/// Locate a stage index in a `StageGraph` by alias name (case-insensitive) or numeric index string.
pub fn find_stage_index(graph : @ast.StageGraph, target : String) -> Int32? {
  @graph.find_stage_index(graph, target)
}

///|
/// Render the multi-stage build DAG as ASCII text.
pub fn render_dag_ascii(graph : @ast.StageGraph) -> String {
  @graph.render_ascii(graph)
}

///|
/// Render the multi-stage build DAG as a Mermaid flowchart.
pub fn render_dag_mermaid(graph : @ast.StageGraph) -> String {
  @graph.render_mermaid(graph)
}

///|
/// Render the multi-stage build DAG as a standalone SVG diagram.
pub fn render_dag_svg(graph : @ast.StageGraph) -> String {
  @graph.render_svg(graph)
}

///|
/// Format a lint result for terminal display.
pub fn format_terminal(
  result : @ast.LintResult,
  use_color~ : Bool = true,
  show_graph~ : Bool = false,
) -> String {
  @report.format_terminal(result, use_color~, show_graph~)
}

///|
/// Format a lint result as JSON.
pub fn format_json(result : @ast.LintResult) -> String {
  @report.format_json(result)
}

///|
/// Format a lint result as SARIF 2.1.0 JSON.
pub fn format_sarif(result : @ast.LintResult) -> String {
  @report.format_sarif(result)
}

///|
/// Format multiple lint results as a combined SARIF 2.1.0 JSON document.
pub fn format_sarif_multi(results : Array[@ast.LintResult]) -> String {
  @report.format_sarif_multi(results)
}

///|
/// Format a lint result as GitHub Actions workflow annotations.
pub fn format_github(result : @ast.LintResult) -> String {
  @report.format_github_annotations(result)
}

///|
/// Format a lint result as a Markdown report.
pub fn format_markdown(result : @ast.LintResult) -> String {
  @report.format_markdown(result)
}

///|
/// Format a unified diff comparing original vs auto-fixed Dockerfile content.
pub fn format_unified_diff(
  original : String,
  fixed : String,
  filename~ : String = "Dockerfile",
) -> String {
  @report.format_unified_diff(original, fixed, filename~)
}

///|
/// Return metadata for all 40 built-in lint rules.
pub fn all_rules() -> Array[@ast.RuleInfo] {
  @rules.all_rules()
}

///|
/// Format the built-in rules catalog as a terminal table.
pub fn format_rules_table() -> String {
  @report.format_rules_table(@rules.all_rules())
}

///|
/// Format the built-in rules catalog as JSON.
pub fn format_rules_json() -> String {
  @report.format_rules_json(@rules.all_rules())
}

///|
/// Return a built-in realistic sample Dockerfile for `--demo` mode and playground presets.
/// Supported names: `node`, `python`, `multistage`, `buildkit`, `good`.
pub fn demo_dockerfile(name : String) -> (String, String) {
  match name.to_lower() {
    "buildkit" => {
      let src =
        #|# syntax=docker/dockerfile:1.7
        #|FROM ${BASE_TOOLS}:3.20 AS tools
        #|RUN apk add --no-cache curl=8.9.0-r0
        #|
        #|FROM debian:12-slim AS dev
        #|WORKDIR /app
        #|COPY .env /app/.env
        #|RUN apt-get update && apt-get upgrade -y && apt-get install curl
        #|COPY <<EOF1 <<EOF2 /app/
        #|hello
        #|EOF1
        #|world
        #|EOF2
        #|USER 10001
        #|HEALTHCHECK NONE
        #|CMD ["/bin/sh"]
        #|
        #|FROM alpine:3.20 AS runtime
        #|WORKDIR /app
        #|RUN --mount=type=bind,from=tools,source=/etc/os-release,target=/tmp/os-release \
        #|    cat /tmp/os-release > /app/tools-info.txt
        #|USER 10001
        #|HEALTHCHECK NONE
        #|CMD ["cat", "/app/tools-info.txt"]
      ("examples/bad_buildkit.Dockerfile", src)
    }
    "python" => {
      let src =
        #|FROM python:latest
        #|MAINTAINER Data Team <data@example.com>
        #|ENV PYTHONUNBUFFERED 1
        #|ENV API_SECRET_KEY=sk-live-hardcoded-demo-key
        #|WORKDIR app
        #|RUN apt-get update
        #|RUN apt-get install -y gcc libpq-dev
        #|COPY . .
        #|RUN pip install -r requirements.txt
        #|RUN chmod 777 /app
        #|EXPOSE 22 8000
        #|CMD python app.py
      ("examples/bad_python.Dockerfile", src)
    }
    "multistage" => {
      let src =
        #|FROM node:20-alpine AS deps
        #|WORKDIR /app
        #|COPY . .
        #|RUN npm install
        #|
        #|FROM alpine:latest AS unused-debug
        #|RUN apk add curl bash
        #|
        #|FROM deps AS builder
        #|RUN npm run build
        #|
        #|FROM nginx:1.27-alpine AS runtime
        #|COPY --from=builder /app/dist /usr/share/nginx/html
        #|COPY nginx.conf mime.types /etc/nginx
        #|CMD nginx -g "daemon off;"
      ("examples/bad_multistage.Dockerfile", src)
    }
    "good" => {
      let src =
        #|# syntax=docker/dockerfile:1.7
        #|FROM golang:1.23.4-alpine AS builder
        #|WORKDIR /src
        #|COPY go.mod go.sum ./
        #|RUN go mod download
        #|COPY . .
        #|RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/server ./cmd/server
        #|
        #|FROM gcr.io/distroless/static-debian12:nonroot AS runtime
        #|LABEL org.opencontainers.image.title="clean-go-service"
        #|COPY --from=builder /out/server /server
        #|EXPOSE 8080/tcp
        #|ENTRYPOINT ["/server"]
      ("examples/good_go.Dockerfile", src)
    }
    _ => {
      let src =
        #|from node:latest
        #|MAINTAINER Web Team <web@example.com>
        #|ENV NODE_ENV production
        #|ENV JWT_SECRET=super-secret-jwt-key
        #|WORKDIR /app
        #|ADD package.json /app/
        #|COPY . .
        #|RUN npm install
        #|RUN curl -sSL https://example.com/setup.sh | sh
        #|EXPOSE 3000
        #|CMD node server.js
      ("examples/bad_node.Dockerfile", src)
    }
  }
}
