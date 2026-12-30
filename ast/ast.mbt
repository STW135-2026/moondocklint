///|
/// Line span in the original Dockerfile (1-based inclusive).
#derive(Eq, Debug)
pub(all) struct Span {
  start_line : Int32
  end_line : Int32
}

///|
/// Create a single-line span.
pub fn Span::single(line : Int32) -> Span {
  { start_line: line, end_line: line, }
}

///|
/// Create a multi-line span.
pub fn Span::range(start_line : Int32, end_line : Int32) -> Span {
  { start_line, end_line, }
}

///|
/// Diagnostic severity levels.
#derive(Eq, Debug)
pub(all) enum Severity {
  Error
  Warning
  Info
  Style
}

///|
/// Numeric rank for severity filtering and sorting (higher is more severe).
pub fn Severity::rank(self : Severity) -> Int32 {
  match self {
    Error => 4
    Warning => 3
    Info => 2
    Style => 1
  }
}

///|
/// Lowercase label for JSON/CLI reporting.
pub fn Severity::label(self : Severity) -> String {
  match self {
    Error => "error"
    Warning => "warning"
    Info => "info"
    Style => "style"
  }
}

///|
/// SARIF 2.1.0 level mapping.
pub fn Severity::sarif_level(self : Severity) -> String {
  match self {
    Error => "error"
    Warning => "warning"
    Info => "note"
    Style => "note"
  }
}

///|
/// Parse a severity label from user input.
pub fn Severity::from_string(s : String) -> Severity? {
  match s.to_lower() {
    "error" | "err" => Some(Error)
    "warning" | "warn" => Some(Warning)
    "info" | "note" => Some(Info)
    "style" => Some(Style)
    _ => None
  }
}

///|
/// Rule category classification.
#derive(Eq, Debug)
pub(all) enum Category {
  Security
  Performance
  MultiStage
  Reliability
  Style
}

///|
/// Human-readable category label.
pub fn Category::label(self : Category) -> String {
  match self {
    Security => "security"
    Performance => "performance"
    MultiStage => "multi-stage"
    Reliability => "reliability"
    Style => "style"
  }
}

///|
/// Dockerfile parser directive such as `# syntax=...` or `# escape=\`.
#derive(Eq, Debug)
pub(all) struct Directive {
  name : String
  value : String
  line : Int32
}

///|
/// Command representation: either JSON exec form `["cmd", "arg"]` or shell string.
#derive(Eq, Debug)
pub(all) enum CommandForm {
  Exec(Array[String])
  Shell(String)
}

///|
/// Parsed `FROM` instruction details.
#derive(Eq, Debug)
pub(all) struct FromSpec {
  platform : String?
  image : String
  tag : String?
  digest : String?
  alias_name : String?
}

///|
/// Parsed `COPY` or `ADD` instruction details.
#derive(Eq, Debug)
pub(all) struct CopySpec {
  from_stage : String?
  chown : String?
  chmod : String?
  link : Bool
  sources : Array[String]
  dest : String
  is_heredoc : Bool
}

///|
/// Key-value pair used by `ARG`, `ENV`, and `LABEL`.
#derive(Eq, Debug)
pub(all) struct KeyValue {
  key : String
  value : String?
}

///|
/// Parsed `HEALTHCHECK` instruction.
#derive(Eq, Debug)
pub(all) enum HealthcheckSpec {
  NoneCheck
  Cmd(Array[String], CommandForm)
}

///|
/// Strongly typed Dockerfile instruction variants.
#derive(Eq, Debug)
pub(all) enum InstructionKind {
  From(FromSpec)
  Run(Array[String], CommandForm)
  Copy(CopySpec)
  Add(CopySpec)
  Env(Array[KeyValue], Bool) // Bool = true if legacy `ENV key value` syntax
  Arg(Array[KeyValue])
  Workdir(String)
  User(String)
  Expose(Array[String])
  Label(Array[KeyValue])
  Cmd(CommandForm)
  Entrypoint(CommandForm)
  Volume(Array[String])
  Shell(Array[String])
  Healthcheck(HealthcheckSpec)
  StopSignal(String)
  Onbuild(String)
  Maintainer(String)
  Unknown(String, String)
}

///|
/// A single parsed Dockerfile instruction with source provenance and inline ignores.
#derive(Eq, Debug)
pub(all) struct Instruction {
  keyword : String
  raw_keyword : String
  raw_args : String
  raw_text : String
  kind : InstructionKind
  span : Span
  ignored_rules : Array[String]
}

///|
/// A full parsed Dockerfile document.
#derive(Eq, Debug)
pub(all) struct Dockerfile {
  source_name : String
  escape_char : Char
  directives : Array[Directive]
  instructions : Array[Instruction]
  lines : Array[String]
  parse_warnings : Array[Diagnostic]
}

///|
/// A single lint diagnostic produced by a rule or parser warning.
#derive(Eq, Debug)
pub(all) struct Diagnostic {
  rule_id : String
  severity : Severity
  category : Category
  span : Span
  message : String
  suggestion : String
  fixable : Bool
}

///|
/// Metadata describing a registered lint rule.
#derive(Eq, Debug)
pub(all) struct RuleInfo {
  id : String
  title : String
  severity : Severity
  category : Category
  fixable : Bool
  hadolint_alias : String?
  description : String
}

///|
/// Configuration controlling linting behavior.
#derive(Eq, Debug)
pub(all) struct LintConfig {
  ignored_rules : Array[String]
  min_severity : Severity
  strict_pinning : Bool
}

///|
/// Default lint configuration (reports Style and above, ignores nothing).
pub fn LintConfig::default() -> LintConfig {
  { ignored_rules: [], min_severity: Style, strict_pinning: false, }
}

///|
/// Check whether a rule ID is ignored by this config.
pub fn LintConfig::is_ignored(self : LintConfig, rule_id : String) -> Bool {
  let upper = rule_id.to_upper()
  for r in self.ignored_rules {
    if r.to_upper() == upper {
      return true
    }
  }
  false
}

///|
/// Check whether a diagnostic passes severity filtering.
pub fn LintConfig::allows(self : LintConfig, diag : Diagnostic) -> Bool {
  !self.is_ignored(diag.rule_id) &&
  diag.severity.rank() >= self.min_severity.rank()
}

///|
/// Extended enterprise policy combining `LintConfig`, target stage, `.dockerignore` text,
/// trusted registry allowlist (`MDL038`), and required OCI labels (`MDL039`).
#derive(Eq, Debug)
pub(all) struct LintPolicy {
  config : LintConfig
  target_stage : String?
  fail_on : String?
  trusted_registries : Array[String]
  required_labels : Array[String]
  dockerignore : String?
}

///|
/// Default lint policy with no extra registry, label, or `.dockerignore` constraints.
pub fn LintPolicy::default() -> LintPolicy {
  {
    config: LintConfig::default(),
    target_stage: None,
    fail_on: None,
    trusted_registries: [],
    required_labels: [],
    dockerignore: None,
  }
}

///|
/// A single stage in a multi-stage Dockerfile.
#derive(Eq, Debug)
pub(all) struct BuildStage {
  index : Int32
  alias_name : String?
  from_spec : FromSpec
  span : Span
  instructions : Array[Instruction]
}

///|
/// Directed dependency edge between build stages (from_index -> to_index).
#derive(Eq, Debug)
pub(all) struct StageEdge {
  provider_stage : Int32
  consumer_stage : Int32
  reason : String
  line : Int32
}

///|
/// Multi-stage build graph analysis result.
#derive(Eq, Debug)
pub(all) struct StageGraph {
  global_args : Array[Instruction]
  stages : Array[BuildStage]
  edges : Array[StageEdge]
  target_stage : Int32?
  reachable_stages : Array[Int32]
  unused_stages : Array[Int32]
  duplicate_aliases : Array[(String, Int32, Int32)]
  invalid_from_refs : Array[(Int32, String, Int32)]
}

///|
/// Complete lint analysis result returned by MoonDockLint.
#derive(Eq, Debug)
pub(all) struct LintResult {
  dockerfile : Dockerfile
  graph : StageGraph
  diagnostics : Array[Diagnostic]
  score : Int32
  grade : String
}
