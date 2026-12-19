function _M0TP313STW135_2d202612moondocklint3ast8RuleInfo(param0, param1, param2, param3, param4, param5, param6) {
  this.id = param0;
  this.title = param1;
  this.severity = param2;
  this.category = param3;
  this.fixable = param4;
  this.hadolint_alias = param5;
  this.description = param6;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPB3MapGsiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TP313STW135_2d202612moondocklint3ast4Span(param0, param1) {
  this.start_line = param0;
  this.end_line = param1;
}
function _M0TP313STW135_2d202612moondocklint3ast10LintConfig(param0, param1, param2) {
  this.ignored_rules = param0;
  this.min_severity = param1;
  this.strict_pinning = param2;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast11InstructionE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast10BuildStageE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGUsiiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP313STW135_2d202612moondocklint3ast10BuildStage(param0, param1, param2, param3, param4) {
  this.index = param0;
  this.alias_name = param1;
  this.from_spec = param2;
  this.span = param3;
  this.instructions = param4;
}
function _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast9StageEdgeE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGUisiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP313STW135_2d202612moondocklint3ast9StageEdge(param0, param1, param2, param3) {
  this.provider_stage = param0;
  this.consumer_stage = param1;
  this.reason = param2;
  this.line = param3;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP313STW135_2d202612moondocklint3ast10StageGraph(param0, param1, param2, param3, param4, param5, param6) {
  this.global_args = param0;
  this.stages = param1;
  this.edges = param2;
  this.reachable_stages = param3;
  this.unused_stages = param4;
  this.duplicate_aliases = param5;
  this.invalid_from_refs = param6;
}
function _M0DTP313STW135_2d202612moondocklint3ast11CommandForm4Exec(param0) {
  this._0 = param0;
}
_M0DTP313STW135_2d202612moondocklint3ast11CommandForm4Exec.prototype.$tag = 0;
function _M0DTP313STW135_2d202612moondocklint3ast11CommandForm5Shell(param0) {
  this._0 = param0;
}
_M0DTP313STW135_2d202612moondocklint3ast11CommandForm5Shell.prototype.$tag = 1;
function _M0TP313STW135_2d202612moondocklint3ast9Directive(param0, param1, param2) {
  this.name = param0;
  this.value = param1;
  this.line = param2;
}
function _M0TP313STW135_2d202612moondocklint3ast8FromSpec(param0, param1, param2, param3, param4) {
  this.platform = param0;
  this.image = param1;
  this.tag = param2;
  this.digest = param3;
  this.alias_name = param4;
}
function _M0TP313STW135_2d202612moondocklint3ast8CopySpec(param0, param1, param2, param3, param4, param5, param6) {
  this.from_stage = param0;
  this.chown = param1;
  this.chmod = param2;
  this.link = param3;
  this.sources = param4;
  this.dest = param5;
  this.is_heredoc = param6;
}
function _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast8KeyValueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP313STW135_2d202612moondocklint3ast8KeyValue(param0, param1) {
  this.key = param0;
  this.value = param1;
}
function _M0DTP313STW135_2d202612moondocklint3ast15HealthcheckSpec9NoneCheck() {}
_M0DTP313STW135_2d202612moondocklint3ast15HealthcheckSpec9NoneCheck.prototype.$tag = 0;
var _M0DTP313STW135_2d202612moondocklint3ast15HealthcheckSpec9NoneCheck__ = new _M0DTP313STW135_2d202612moondocklint3ast15HealthcheckSpec9NoneCheck();
function _M0DTP313STW135_2d202612moondocklint3ast15HealthcheckSpec3Cmd(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP313STW135_2d202612moondocklint3ast15HealthcheckSpec3Cmd.prototype.$tag = 1;
function _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast9DirectiveE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast10DiagnosticE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind4From(param0) {
  this._0 = param0;
}
_M0DTP313STW135_2d202612moondocklint3ast15InstructionKind4From.prototype.$tag = 0;
function _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind3Run(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP313STW135_2d202612moondocklint3ast15InstructionKind3Run.prototype.$tag = 1;
function _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind4Copy(param0) {
  this._0 = param0;
}
_M0DTP313STW135_2d202612moondocklint3ast15InstructionKind4Copy.prototype.$tag = 2;
function _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind3Add(param0) {
  this._0 = param0;
}
_M0DTP313STW135_2d202612moondocklint3ast15InstructionKind3Add.prototype.$tag = 3;
function _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind3Env(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP313STW135_2d202612moondocklint3ast15InstructionKind3Env.prototype.$tag = 4;
function _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind3Arg(param0) {
  this._0 = param0;
}
_M0DTP313STW135_2d202612moondocklint3ast15InstructionKind3Arg.prototype.$tag = 5;
function _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind7Workdir(param0) {
  this._0 = param0;
}
_M0DTP313STW135_2d202612moondocklint3ast15InstructionKind7Workdir.prototype.$tag = 6;
function _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind4User(param0) {
  this._0 = param0;
}
_M0DTP313STW135_2d202612moondocklint3ast15InstructionKind4User.prototype.$tag = 7;
function _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind6Expose(param0) {
  this._0 = param0;
}
_M0DTP313STW135_2d202612moondocklint3ast15InstructionKind6Expose.prototype.$tag = 8;
function _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind5Label(param0) {
  this._0 = param0;
}
_M0DTP313STW135_2d202612moondocklint3ast15InstructionKind5Label.prototype.$tag = 9;
function _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind3Cmd(param0) {
  this._0 = param0;
}
_M0DTP313STW135_2d202612moondocklint3ast15InstructionKind3Cmd.prototype.$tag = 10;
function _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind10Entrypoint(param0) {
  this._0 = param0;
}
_M0DTP313STW135_2d202612moondocklint3ast15InstructionKind10Entrypoint.prototype.$tag = 11;
function _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind6Volume(param0) {
  this._0 = param0;
}
_M0DTP313STW135_2d202612moondocklint3ast15InstructionKind6Volume.prototype.$tag = 12;
function _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind5Shell(param0) {
  this._0 = param0;
}
_M0DTP313STW135_2d202612moondocklint3ast15InstructionKind5Shell.prototype.$tag = 13;
function _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind11Healthcheck(param0) {
  this._0 = param0;
}
_M0DTP313STW135_2d202612moondocklint3ast15InstructionKind11Healthcheck.prototype.$tag = 14;
function _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind10StopSignal(param0) {
  this._0 = param0;
}
_M0DTP313STW135_2d202612moondocklint3ast15InstructionKind10StopSignal.prototype.$tag = 15;
function _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind7Onbuild(param0) {
  this._0 = param0;
}
_M0DTP313STW135_2d202612moondocklint3ast15InstructionKind7Onbuild.prototype.$tag = 16;
function _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind10Maintainer(param0) {
  this._0 = param0;
}
_M0DTP313STW135_2d202612moondocklint3ast15InstructionKind10Maintainer.prototype.$tag = 17;
function _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind7Unknown(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP313STW135_2d202612moondocklint3ast15InstructionKind7Unknown.prototype.$tag = 18;
function _M0TP313STW135_2d202612moondocklint3ast10Diagnostic(param0, param1, param2, param3, param4, param5, param6) {
  this.rule_id = param0;
  this.severity = param1;
  this.category = param2;
  this.span = param3;
  this.message = param4;
  this.suggestion = param5;
  this.fixable = param6;
}
function _M0TP313STW135_2d202612moondocklint3ast11Instruction(param0, param1, param2, param3, param4, param5, param6) {
  this.keyword = param0;
  this.raw_keyword = param1;
  this.raw_args = param2;
  this.raw_text = param3;
  this.kind = param4;
  this.span = param5;
  this.ignored_rules = param6;
}
function _M0TP313STW135_2d202612moondocklint3ast10Dockerfile(param0, param1, param2, param3, param4, param5) {
  this.source_name = param0;
  this.escape_char = param1;
  this.directives = param2;
  this.instructions = param3;
  this.lines = param4;
  this.parse_warnings = param5;
}
function _M0TPB5ArrayGRP313STW135_2d202612moondocklint5rules10AppliedFixE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP313STW135_2d202612moondocklint5rules10AppliedFix(param0, param1, param2) {
  this.rule_id = param0;
  this.line = param1;
  this.description = param2;
}
function _M0TP313STW135_2d202612moondocklint5rules9FixResult(param0, param1) {
  this.fixed_source = param0;
  this.applied = param1;
}
function _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast8RuleInfoE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP313STW135_2d202612moondocklint3ast10LintResult(param0, param1, param2, param3, param4) {
  this.dockerfile = param0;
  this.graph = param1;
  this.diagnostics = param2;
  this.score = param3;
  this.grade = param4;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2413 = "DL3002";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2414 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL001", "Final stage runs as root", 1, 0, false, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2413, "Final runtime stage should switch to a non-root USER to reduce container privilege escalation risk.");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2415 = "DL3020";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2416 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL003", "Prefer COPY over ADD", 1, 0, true, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2415, "Use COPY for local files/directories and explicit curl/wget + checksum verification for remote assets instead of ADD.");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2417 = "DL3004";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2418 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL005", "Avoid using sudo in RUN", 0, 0, false, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2417, "Avoid sudo inside Dockerfiles; switch users explicitly with USER or gosu.");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2419 = "DL3007";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2420 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL008", "Unpinned base image version", 1, 0, false, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2419, "Pin base images to an explicit version tag or immutable @sha256 digest rather than :latest or an untagged image.");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2421 = "DL3011";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2422 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL009", "Risky or invalid EXPOSE port", 1, 0, false, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2421, "Exposed ports must be valid TCP/UDP ports (1-65535) and avoid insecure administrative ports (22, 23, 3389).");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2423 = "DL3009";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2424 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL011", "Standalone apt-get update without install", 1, 1, false, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2423, "Always chain `apt-get update && apt-get install` in the same RUN layer to prevent stale cached package lists.");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2425 = "DL3015";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2426 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL012", "apt-get install missing --no-install-recommends", 2, 1, true, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2425, "Pass `--no-install-recommends` to `apt-get install` to avoid pulling unnecessary recommended packages.");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2427 = "DL3009";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2428 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL013", "apt-get install without cleaning apt lists", 1, 1, false, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2427, "Delete `/var/lib/apt/lists/*` in the same RUN layer after `apt-get install` to minimize image size.");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2429 = "DL3019";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2430 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL014", "apk add without --no-cache", 1, 1, true, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2429, "Use `apk add --no-cache` on Alpine images to avoid persisting the apk package index cache in the layer.");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2431 = "DL3042";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2432 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL015", "pip install without --no-cache-dir", 1, 1, true, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2431, "Pass `--no-cache-dir` to `pip install` (or use a BuildKit cache mount) to avoid storing wheel caches inside the image.");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2433 = "DL3059";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2434 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL017", "Consecutive RUN instructions can be merged", 2, 1, false, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2433, "Multiple adjacent RUN instructions create extra image layers; combine related commands with `&&` when appropriate.");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2435 = "DL3032";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2436 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL018", "yum/dnf install without clean all", 1, 1, false, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2435, "Run `yum clean all` or `dnf clean all` in the same RUN layer to remove cached RPM metadata.");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2437 = "DL3024";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2438 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL020", "Duplicate build stage alias", 0, 2, false, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2437, "Stage aliases in `FROM ... AS <alias>` must be unique (case-insensitive).");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2439 = "DL3022";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2440 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL021", "Invalid or forward stage reference in --from", 0, 2, false, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2439, "`COPY --from` must reference an earlier stage alias/index or a valid external image.");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2441 = "DL3003";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2442 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL022", "Use WORKDIR instead of cd in RUN", 1, 3, false, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2441, "Use WORKDIR to change directories rather than `cd ... && ...` inside RUN.");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2443 = "DL3000";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2444 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL023", "Use absolute path in WORKDIR", 1, 3, false, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2443, "WORKDIR should use an absolute path (starting with `/` or Windows drive / `$VAR`) for predictable directory state.");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2445 = "DL4003";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2446 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL024", "Multiple CMD instructions in the same stage", 1, 3, false, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2445, "Only the last CMD instruction in a build stage takes effect.");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2447 = "DL4004";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2448 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL025", "Multiple ENTRYPOINT instructions in the same stage", 1, 3, false, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2447, "Only the last ENTRYPOINT instruction in a build stage takes effect.");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2449 = "DL3025";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2450 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL026", "Use JSON exec form for CMD and ENTRYPOINT", 1, 3, true, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2449, "Shell form wraps commands in `/bin/sh -c`, preventing PID 1 from receiving SIGTERM signals cleanly.");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2451 = "DL4006";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2452 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL027", "Pipe in RUN without pipefail", 1, 3, false, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2451, "When using pipes (`|`) in RUN, enable `set -o pipefail` (or `SHELL [\"/bin/bash\", \"-o\", \"pipefail\", \"-c\"]`) so upstream failures are not silently ignored.");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2453 = "DL4000";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2454 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL028", "Deprecated MAINTAINER instruction", 1, 4, true, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2453, "MAINTAINER is deprecated; replace it with `LABEL org.opencontainers.image.authors=\"...\"`.");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2455 = "DL3021";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2456 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL030", "Multi-source COPY destination must end with `/`", 0, 3, true, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2455, "When copying more than 1 source file, the destination path must end with `/` to denote a directory.");
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2457 = "DL3008";
var _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2458 = new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL032", "Unpinned package version in apt-get/apk/pip", 3, 3, false, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6constrS2457, "Pinning explicit package versions (`pkg=1.2.3` / `pkg==1.2.3`) improves build reproducibility.");
var _M0FP313STW135_2d202612moondocklint5rules21is__absolute__workdirN6recordS2075 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP313STW135_2d202612moondocklint5rules21is__absolute__workdirN6recordS2076 = new _M0TPC16string10StringView("$", 0, 1);
var _M0FP313STW135_2d202612moondocklint5rules21is__absolute__workdirN6recordS2077 = new _M0TPC16string10StringView("~", 0, 1);
var _M0MPC16string10StringView4findN6constrS525 = 0;
var _M0FP313STW135_2d202612moondocklint5rules25enables__pipefail__inlineN6recordS2022 = new _M0TPC16string10StringView("set -o pipefail", 0, 15);
var _M0FP313STW135_2d202612moondocklint5rules25enables__pipefail__inlineN6recordS2023 = new _M0TPC16string10StringView("set -euo pipefail", 0, 17);
var _M0FP313STW135_2d202612moondocklint5rules25enables__pipefail__inlineN6recordS2024 = new _M0TPC16string10StringView("set -eo pipefail", 0, 16);
var _M0FP313STW135_2d202612moondocklint5rules25enables__pipefail__inlineN6recordS2025 = new _M0TPC16string10StringView("pipefail", 0, 8);
var _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2027 = new _M0TPC16string10StringView("-", 0, 1);
var _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2028 = new _M0TPC16string10StringView("./", 0, 2);
var _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2029 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2030 = new _M0TPC16string10StringView("$", 0, 1);
var _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2031 = new _M0TPC16string10StringView("http://", 0, 7);
var _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2032 = new _M0TPC16string10StringView("https://", 0, 8);
var _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2033 = new _M0TPC16string10StringView("=", 0, 1);
var _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2034 = new _M0TPC16string10StringView("=", 0, 1);
var _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2035 = new _M0TPC16string10StringView("<", 0, 1);
var _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2036 = new _M0TPC16string10StringView(">", 0, 1);
var _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2037 = new _M0TPC16string10StringView("==", 0, 2);
var _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2038 = new _M0TPC16string10StringView(">=", 0, 2);
var _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2039 = new _M0TPC16string10StringView("<=", 0, 2);
var _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2040 = new _M0TPC16string10StringView("~=", 0, 2);
var _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2041 = new _M0TPC16string10StringView("@", 0, 1);
var _M0FP313STW135_2d202612moondocklint5rules35run__reliability__and__style__rulesN6recordS2086 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1826 = new _M0TPC16string10StringView("npm install", 0, 11);
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1827 = new _M0TPC16string10StringView("npm ci", 0, 6);
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6constrS1828 = "npm";
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1829 = new _M0TPC16string10StringView("pnpm install", 0, 12);
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6constrS1830 = "pnpm";
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1831 = new _M0TPC16string10StringView("yarn install", 0, 12);
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1832 = new _M0TPC16string10StringView("yarn --frozen", 0, 13);
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6constrS1833 = "yarn";
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1834 = new _M0TPC16string10StringView("pip install", 0, 11);
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1835 = new _M0TPC16string10StringView("pip3 install", 0, 12);
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6constrS1836 = "pip";
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1837 = new _M0TPC16string10StringView("poetry install", 0, 14);
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1838 = new _M0TPC16string10StringView("uv sync", 0, 7);
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6constrS1839 = "python";
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1840 = new _M0TPC16string10StringView("go mod download", 0, 15);
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6constrS1841 = "go";
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1842 = new _M0TPC16string10StringView("cargo fetch", 0, 11);
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1843 = new _M0TPC16string10StringView("cargo build", 0, 11);
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6constrS1844 = "cargo";
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1845 = new _M0TPC16string10StringView("bundle install", 0, 14);
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6constrS1846 = "bundler";
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1847 = new _M0TPC16string10StringView("composer install", 0, 16);
var _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6constrS1848 = "composer";
var _M0FP313STW135_2d202612moondocklint5rules29has__yum__dnf__without__cleanN6recordS1929 = new _M0TPC16string10StringView("yum install", 0, 11);
var _M0FP313STW135_2d202612moondocklint5rules29has__yum__dnf__without__cleanN6recordS1930 = new _M0TPC16string10StringView("yum -y install", 0, 14);
var _M0FP313STW135_2d202612moondocklint5rules29has__yum__dnf__without__cleanN6recordS1931 = new _M0TPC16string10StringView("dnf install", 0, 11);
var _M0FP313STW135_2d202612moondocklint5rules29has__yum__dnf__without__cleanN6recordS1932 = new _M0TPC16string10StringView("dnf -y install", 0, 14);
var _M0FP313STW135_2d202612moondocklint5rules29has__yum__dnf__without__cleanN6recordS1933 = new _M0TPC16string10StringView("yum clean all", 0, 13);
var _M0FP313STW135_2d202612moondocklint5rules29has__yum__dnf__without__cleanN6recordS1934 = new _M0TPC16string10StringView("dnf clean all", 0, 13);
var _M0FP313STW135_2d202612moondocklint5rules29has__yum__dnf__without__cleanN6recordS1935 = new _M0TPC16string10StringView("/var/cache/yum", 0, 14);
var _M0FP313STW135_2d202612moondocklint5rules29has__yum__dnf__without__cleanN6recordS1936 = new _M0TPC16string10StringView("/var/cache/dnf", 0, 14);
var _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1950 = new _M0TPC16string10StringView("package.json", 0, 12);
var _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1951 = new _M0TPC16string10StringView("package-lock.json", 0, 17);
var _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1952 = new _M0TPC16string10StringView("pnpm-lock.yaml", 0, 14);
var _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1953 = new _M0TPC16string10StringView("yarn.lock", 0, 9);
var _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1954 = new _M0TPC16string10StringView("requirements", 0, 12);
var _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1955 = new _M0TPC16string10StringView("pyproject.toml", 0, 14);
var _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1956 = new _M0TPC16string10StringView("poetry.lock", 0, 11);
var _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1957 = new _M0TPC16string10StringView("pipfile", 0, 7);
var _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1958 = new _M0TPC16string10StringView("go.mod", 0, 6);
var _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1959 = new _M0TPC16string10StringView("go.sum", 0, 6);
var _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1960 = new _M0TPC16string10StringView("cargo.toml", 0, 10);
var _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1961 = new _M0TPC16string10StringView("cargo.lock", 0, 10);
var _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1962 = new _M0TPC16string10StringView("moon.mod", 0, 8);
var _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1963 = new _M0TPC16string10StringView("gemfile", 0, 7);
var _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1964 = new _M0TPC16string10StringView("composer.json", 0, 13);
var _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1965 = new _M0TPC16string10StringView("pom.xml", 0, 7);
var _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1966 = new _M0TPC16string10StringView("build.gradle", 0, 12);
var _M0FP313STW135_2d202612moondocklint5rules17has__cache__mountN6recordS1892 = new _M0TPC16string10StringView("type=cache", 0, 10);
var _M0FP313STW135_2d202612moondocklint5rules17run__cache__rulesN6recordS1975 = new _M0TPC16string10StringView("--no-install-recommends", 0, 23);
var _M0FP313STW135_2d202612moondocklint5rules17run__cache__rulesN6recordS1976 = new _M0TPC16string10StringView("/var/lib/apt/lists", 0, 18);
var _M0FP313STW135_2d202612moondocklint5rules20check__expose__tokenN6recordS1657 = new _M0TPC16string10StringView("$", 0, 1);
var _M0FP313STW135_2d202612moondocklint5rules20check__expose__tokenN5tupleS1658 = { _0: true, _1: "" };
var _M0FP313STW135_2d202612moondocklint5rules20check__expose__tokenN5tupleS1659 = { _0: true, _1: "" };
var _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1512 = new _M0TPC16string10StringView("_FILE", 0, 5);
var _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1513 = new _M0TPC16string10StringView("_PATH", 0, 5);
var _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1514 = new _M0TPC16string10StringView("_ENABLED", 0, 8);
var _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1515 = new _M0TPC16string10StringView("_TTL", 0, 4);
var _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1516 = new _M0TPC16string10StringView("_TIMEOUT", 0, 8);
var _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1517 = new _M0TPC16string10StringView("PUBLIC_", 0, 7);
var _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1518 = new _M0TPC16string10StringView("PASSWORD", 0, 8);
var _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1519 = new _M0TPC16string10StringView("PASSWD", 0, 6);
var _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1520 = new _M0TPC16string10StringView("SECRET", 0, 6);
var _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1521 = new _M0TPC16string10StringView("API_KEY", 0, 7);
var _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1522 = new _M0TPC16string10StringView("APIKEY", 0, 6);
var _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1523 = new _M0TPC16string10StringView("ACCESS_KEY", 0, 10);
var _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1524 = new _M0TPC16string10StringView("PRIVATE_KEY", 0, 11);
var _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1525 = new _M0TPC16string10StringView("AUTH_TOKEN", 0, 10);
var _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1526 = new _M0TPC16string10StringView("ACCESS_TOKEN", 0, 12);
var _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1527 = new _M0TPC16string10StringView("BEARER_TOKEN", 0, 12);
var _M0FP313STW135_2d202612moondocklint5rules30is__scratch__or__nonroot__baseN6recordS1502 = new _M0TPC16string10StringView("nonroot", 0, 7);
var _M0FP313STW135_2d202612moondocklint5rules17is__archive__pathN6recordS1534 = new _M0TPC16string10StringView(".tar", 0, 4);
var _M0FP313STW135_2d202612moondocklint5rules17is__archive__pathN6recordS1535 = new _M0TPC16string10StringView(".tar.gz", 0, 7);
var _M0FP313STW135_2d202612moondocklint5rules17is__archive__pathN6recordS1536 = new _M0TPC16string10StringView(".tgz", 0, 4);
var _M0FP313STW135_2d202612moondocklint5rules17is__archive__pathN6recordS1537 = new _M0TPC16string10StringView(".tar.bz2", 0, 8);
var _M0FP313STW135_2d202612moondocklint5rules17is__archive__pathN6recordS1538 = new _M0TPC16string10StringView(".tbz2", 0, 5);
var _M0FP313STW135_2d202612moondocklint5rules17is__archive__pathN6recordS1539 = new _M0TPC16string10StringView(".tar.xz", 0, 7);
var _M0FP313STW135_2d202612moondocklint5rules17is__archive__pathN6recordS1540 = new _M0TPC16string10StringView(".txz", 0, 4);
var _M0FP313STW135_2d202612moondocklint5rules17is__archive__pathN6recordS1541 = new _M0TPC16string10StringView(".tar.zst", 0, 8);
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FP313STW135_2d202612moondocklint5rules20has__pipe__to__shellN6recordS1599 = new _M0TPC16string10StringView("curl ", 0, 5);
var _M0FP313STW135_2d202612moondocklint5rules20has__pipe__to__shellN6recordS1600 = new _M0TPC16string10StringView("wget ", 0, 5);
var _M0FP313STW135_2d202612moondocklint5rules20has__pipe__to__shellN6recordS1601 = new _M0TPC16string10StringView("curl ", 0, 5);
var _M0FP313STW135_2d202612moondocklint5rules20has__pipe__to__shellN6recordS1602 = new _M0TPC16string10StringView("wget ", 0, 5);
var _M0FP313STW135_2d202612moondocklint5rules14is__root__userN6recordS1508 = new _M0TPC16string10StringView("root:", 0, 5);
var _M0FP313STW135_2d202612moondocklint5rules14is__root__userN6recordS1509 = new _M0TPC16string10StringView("0:", 0, 2);
var _M0FP313STW135_2d202612moondocklint5rules27has__world__writable__chmodN6recordS1619 = new _M0TPC16string10StringView("-", 0, 1);
var _M0FP313STW135_2d202612moondocklint5rules27has__world__writable__chmodN6recordS1620 = new _M0TPC16string10StringView("a+w", 0, 3);
var _M0FP313STW135_2d202612moondocklint5rules27has__world__writable__chmodN6recordS1621 = new _M0TPC16string10StringView("o+w", 0, 3);
var _M0FP313STW135_2d202612moondocklint5rules27has__world__writable__chmodN6recordS1622 = new _M0TPC16string10StringView("a=rwx", 0, 5);
var _M0FP313STW135_2d202612moondocklint5rules15is__remote__urlN6recordS1544 = new _M0TPC16string10StringView("http://", 0, 7);
var _M0FP313STW135_2d202612moondocklint5rules15is__remote__urlN6recordS1545 = new _M0TPC16string10StringView("https://", 0, 8);
var _M0FP313STW135_2d202612moondocklint5rules15is__remote__urlN6recordS1546 = new _M0TPC16string10StringView("git@", 0, 4);
var _M0FP313STW135_2d202612moondocklint5rules28is__hardcoded__secret__valueN6recordS1530 = new _M0TPC16string10StringView("$", 0, 1);
var _M0FP313STW135_2d202612moondocklint5rules20run__security__rulesN6recordS1704 = new _M0TPC16string10StringView("$", 0, 1);
var _M0FP313STW135_2d202612moondocklint5rules20run__security__rulesN6recordS1705 = new _M0TPC16string10StringView("distroless", 0, 10);
var _M0FP313STW135_2d202612moondocklint5graph28looks__like__external__imageN6recordS923 = new _M0TPC16string10StringView(":", 0, 1);
var _M0FP313STW135_2d202612moondocklint5graph28looks__like__external__imageN6recordS924 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP313STW135_2d202612moondocklint5graph28looks__like__external__imageN6recordS925 = new _M0TPC16string10StringView("@", 0, 1);
var _M0FP313STW135_2d202612moondocklint5graph7analyzeN6recordS934 = new _M0TPC16string10StringView("$", 0, 1);
var _M0FP313STW135_2d202612moondocklint6parser20parse__copy__or__addN6recordS1360 = new _M0TPC16string10StringView("--from=", 0, 7);
var _M0FP313STW135_2d202612moondocklint6parser20parse__copy__or__addN6recordS1361 = new _M0TPC16string10StringView("--chown=", 0, 8);
var _M0FP313STW135_2d202612moondocklint6parser20parse__copy__or__addN6recordS1362 = new _M0TPC16string10StringView("--chmod=", 0, 8);
var _M0FP313STW135_2d202612moondocklint6parser11parse__fromN6recordS1341 = new _M0TPC16string10StringView("--platform=", 0, 11);
var _M0FP313STW135_2d202612moondocklint6parser22parse__ignore__commentN6recordS1263 = new _M0TPC16string10StringView("#", 0, 1);
var _M0FP313STW135_2d202612moondocklint6parser22parse__ignore__commentN6recordS1264 = new _M0TPC16string10StringView("moondocklint ignore=", 0, 20);
var _M0FP313STW135_2d202612moondocklint6parser22parse__ignore__commentN6recordS1265 = new _M0TPC16string10StringView("moondocklint: ignore=", 0, 21);
var _M0FP313STW135_2d202612moondocklint6parser22parse__ignore__commentN6recordS1266 = new _M0TPC16string10StringView("hadolint ignore=", 0, 16);
var _M0FP313STW135_2d202612moondocklint6parser16parse__directiveN6recordS1251 = new _M0TPC16string10StringView("#", 0, 1);
var _M0FP313STW135_2d202612moondocklint6parser13parse_2einnerN6recordS1428 = new _M0TPC16string10StringView("#", 0, 1);
var _M0FP313STW135_2d202612moondocklint6parser13parse_2einnerN6recordS1429 = new _M0TPC16string10StringView("#", 0, 1);
var _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2302 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2303 = new _M0TPC16string10StringView("\t", 0, 1);
var _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2304 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2305 = new _M0TPC16string10StringView("apk add ", 0, 8);
var _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2306 = new _M0TPC16string10StringView("--no-cache", 0, 10);
var _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2307 = new _M0TPC16string10StringView("--no-cache-dir", 0, 14);
var _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2308 = new _M0TPC16string10StringView("pip3 install ", 0, 13);
var _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2309 = new _M0TPC16string10StringView("pip install ", 0, 12);
var _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2310 = new _M0TPC16string10StringView("--no-install-recommends", 0, 23);
var _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2311 = new _M0TPC16string10StringView("apt-get install ", 0, 16);
var _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2312 = new _M0TPC16string10StringView("--no-install-recommends", 0, 23);
var _M0FP213STW135_2d202612moondocklint16demo__dockerfileN3srcS2631 = "FROM python:latest\nMAINTAINER Data Team <data@example.com>\nENV PYTHONUNBUFFERED 1\nENV API_SECRET_KEY=sk-live-hardcoded-demo-key\nWORKDIR app\nRUN apt-get update\nRUN apt-get install -y gcc libpq-dev\nCOPY . .\nRUN pip install -r requirements.txt\nRUN chmod 777 /app\nEXPOSE 22 8000\nCMD python app.py";
var _M0FP213STW135_2d202612moondocklint16demo__dockerfileN3srcS2632 = "FROM node:20-alpine AS deps\nWORKDIR /app\nCOPY . .\nRUN npm install\n\nFROM alpine:latest AS unused-debug\nRUN apk add curl bash\n\nFROM deps AS builder\nRUN npm run build\n\nFROM nginx:1.27-alpine AS runtime\nCOPY --from=builder /app/dist /usr/share/nginx/html\nCOPY nginx.conf mime.types /etc/nginx\nCMD nginx -g \"daemon off;\"";
var _M0FP213STW135_2d202612moondocklint16demo__dockerfileN3srcS2633 = "# syntax=docker/dockerfile:1.7\nFROM golang:1.23.4-alpine AS builder\nWORKDIR /src\nCOPY go.mod go.sum ./\nRUN go mod download\nCOPY . .\nRUN CGO_ENABLED=0 go build -trimpath -ldflags=\"-s -w\" -o /out/server ./cmd/server\n\nFROM gcr.io/distroless/static-debian12:nonroot AS runtime\nLABEL org.opencontainers.image.title=\"clean-go-service\"\nCOPY --from=builder /out/server /server\nEXPOSE 8080/tcp\nENTRYPOINT [\"/server\"]";
var _M0FP213STW135_2d202612moondocklint16demo__dockerfileN3srcS2634 = "from node:latest\nMAINTAINER Web Team <web@example.com>\nENV NODE_ENV production\nENV JWT_SECRET=super-secret-jwt-key\nWORKDIR /app\nADD package.json /app/\nCOPY . .\nRUN npm install\nRUN curl -sSL https://example.com/setup.sh | sh\nEXPOSE 3000\nCMD node server.js";
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP313STW135_2d202612moondocklint5rules10AppliedFixEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP313STW135_2d202612moondocklint3ast10DiagnosticE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP313STW135_2d202612moondocklint5rules10AppliedFixEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP313STW135_2d202612moondocklint3ast10DiagnosticE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP313STW135_2d202612moondocklint3ast10DiagnosticE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGbE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGbE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP313STW135_2d202612moondocklint3ast10DiagnosticE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP313STW135_2d202612moondocklint3ast10DiagnosticE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0IP016_24default__implPB7Compare2gtGsE(x, y) {
  return _M0IPC16string6StringPB7Compare7compare(x, y) > 0;
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGbE(self, logger) {
  logger.method_table.method_0(logger.self, self ? "true" : "false");
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS525;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string6String8find__by(self, pred) {
  const _p = new _M0TPC16string10StringView(self, 0, self.length);
  const _p$2 = _p.str;
  const _p$3 = _p.start;
  const _p$4 = _p.end;
  let _tmp = _p$3;
  let _tmp$2 = 0;
  while (true) {
    const _p$5 = _tmp;
    const _p$6 = _tmp$2;
    if (_p$5 < _p$4) {
      let _p$7;
      let _p$8;
      _L: {
        const _p$9 = _p$2.charCodeAt(_p$5);
        if (_p$9 >= 55296 && _p$9 <= 56319 && (_p$5 + 1 | 0) < _p$4) {
          const _p$10 = _p$2.charCodeAt(_p$5 + 1 | 0);
          if (_p$10 >= 56320 && _p$10 <= 57343) {
            const _tmp$3 = _p$5 + 2 | 0;
            const _p$11 = (((Math.imul(_p$9 - 55296 | 0, 1024) | 0) + _p$10 | 0) - 56320 | 0) + 65536 | 0;
            _p$7 = _tmp$3;
            _p$8 = _p$11;
            break _L;
          } else {
            const _tmp$3 = _p$5 + 1 | 0;
            const _p$11 = _p$9;
            _p$7 = _tmp$3;
            _p$8 = _p$11;
            break _L;
          }
        } else {
          const _tmp$3 = _p$5 + 1 | 0;
          const _p$10 = _p$9;
          _p$7 = _tmp$3;
          _p$8 = _p$10;
          break _L;
        }
      }
      if (pred(_p$8)) {
        return _p$6;
      }
      _tmp = _p$7;
      const _p$9 = _p$8;
      _tmp$2 = _p$6 + (_p$9 <= 65535 ? 1 : 2) | 0;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0MPC16string10StringView11has__suffix(self, str) {
  const self_len = self.end - self.start | 0;
  const str_len = str.end - str.start | 0;
  if (str_len <= self_len) {
    const start = self_len - str_len | 0;
    return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
  } else {
    return false;
  }
}
function _M0MPC16string6String11has__suffix(self, str) {
  return _M0MPC16string10StringView11has__suffix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string6String11has__prefix(self, str) {
  return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC15array5Array13Array_2einnerGcE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGcE([], 0) : new _M0TPB5ArrayGcE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRP313STW135_2d202612moondocklint3ast10DiagnosticE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRP313STW135_2d202612moondocklint3ast10DiagnosticE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP313STW135_2d202612moondocklint3ast10DiagnosticE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRP313STW135_2d202612moondocklint3ast10DiagnosticE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP313STW135_2d202612moondocklint3ast10DiagnosticE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP313STW135_2d202612moondocklint3ast10DiagnosticE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP313STW135_2d202612moondocklint3ast10DiagnosticE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView8contains(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = _M0MPC16string10StringView4find(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function _M0MPC16string6String8contains(self, str) {
  return _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC14char4Char20is__ascii__uppercase(self) {
  return self >= 65 && self <= 90;
}
function _M0MPC16string6String9to__lower(self) {
  const _bind = _M0MPC16string6String8find__by(self, (c) => _M0MPC14char4Char20is__ascii__uppercase(c));
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.length);
    const head = new _M0TPC16string10StringView(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, _idx);
    const _bind_end = self.length;
    let _tmp = _idx;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind_end) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind_end) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__uppercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  }
}
function _M0MPC14char4Char20is__ascii__lowercase(self) {
  return self >= 97 && self <= 122;
}
function _M0MPC16string6String9to__upper(self) {
  const _bind = _M0MPC16string6String8find__by(self, (c) => _M0MPC14char4Char20is__ascii__lowercase(c));
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.length);
    const head = new _M0TPC16string10StringView(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, _idx);
    const _bind_end = self.length;
    let _tmp = _idx;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind_end) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind_end) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__lowercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char - 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  }
}
function _M0IPC16string6StringPB7Compare7compare(self, other) {
  const len = self.length;
  const _bind = $compare_int(len, other.length);
  if (_bind === 0) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const x = self.charCodeAt(i);
        const y = other.charCodeAt(i);
        if (x !== y) {
          return x < y ? -1 : 1;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return 0;
  } else {
    return _bind;
  }
}
function _M0MPC16string6String9to__array(self) {
  const chars = _M0MPC15array5Array13Array_2einnerGcE(self.length);
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = self.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _M0MPC15array5Array4pushGcE(chars, _decoded_char);
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return chars;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsiE(self, key, value) {
  _M0MPB3Map15set__with__hashGsiE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      const v = self.charCodeAt(i);
      acc = _M0FPB13consume4__acc(acc, v);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0MP313STW135_2d202612moondocklint3ast4Span6single(line) {
  return new _M0TP313STW135_2d202612moondocklint3ast4Span(line, line);
}
function _M0MP313STW135_2d202612moondocklint3ast4Span5range(start_line, end_line) {
  return new _M0TP313STW135_2d202612moondocklint3ast4Span(start_line, end_line);
}
function _M0MP313STW135_2d202612moondocklint3ast8Severity4rank(self) {
  switch (self) {
    case 0: {
      return 4;
    }
    case 1: {
      return 3;
    }
    case 2: {
      return 2;
    }
    default: {
      return 1;
    }
  }
}
function _M0MP313STW135_2d202612moondocklint3ast8Severity5label(self) {
  switch (self) {
    case 0: {
      return "error";
    }
    case 1: {
      return "warning";
    }
    case 2: {
      return "info";
    }
    default: {
      return "style";
    }
  }
}
function _M0MP313STW135_2d202612moondocklint3ast8Severity12sarif__level(self) {
  switch (self) {
    case 0: {
      return "error";
    }
    case 1: {
      return "warning";
    }
    case 2: {
      return "note";
    }
    default: {
      return "note";
    }
  }
}
function _M0MP313STW135_2d202612moondocklint3ast8Category5label(self) {
  switch (self) {
    case 0: {
      return "security";
    }
    case 1: {
      return "performance";
    }
    case 2: {
      return "multi-stage";
    }
    case 3: {
      return "reliability";
    }
    default: {
      return "style";
    }
  }
}
function _M0MP313STW135_2d202612moondocklint3ast10LintConfig7default() {
  return new _M0TP313STW135_2d202612moondocklint3ast10LintConfig(new _M0TPB5ArrayGsE([], 0), 3, false);
}
function _M0FP313STW135_2d202612moondocklint5graph18parse__nonneg__int(s) {
  const chars = _M0MPC16string6String9to__array(s);
  if (chars.len === 0) {
    return undefined;
  }
  let val = 0;
  const _bind = chars.len;
  const _bind$2 = chars.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const c = _bind$2[_];
      if (c >= 48 && c <= 57) {
        val = (Math.imul(val, 10) | 0) + (c - 48 | 0) | 0;
      } else {
        return undefined;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return val;
}
function _M0FP313STW135_2d202612moondocklint5graph28looks__like__external__image(ref_str) {
  return _M0MPC16string6String8contains(ref_str, _M0FP313STW135_2d202612moondocklint5graph28looks__like__external__imageN6recordS923) || (_M0MPC16string6String8contains(ref_str, _M0FP313STW135_2d202612moondocklint5graph28looks__like__external__imageN6recordS924) || _M0MPC16string6String8contains(ref_str, _M0FP313STW135_2d202612moondocklint5graph28looks__like__external__imageN6recordS925));
}
function _M0FP313STW135_2d202612moondocklint5graph13contains__int(arr, target) {
  const _bind = arr.len;
  const _bind$2 = arr.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const x = _bind$2[_];
      if (x === target) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP313STW135_2d202612moondocklint5graph7analyze(df) {
  const global_args = new _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast11InstructionE([], 0);
  const stages = new _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast10BuildStageE([], 0);
  const _bind = [];
  const alias_to_index = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  const alias_first_line = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$2, 0, 0), undefined);
  const duplicate_aliases = new _M0TPB5ArrayGUsiiEE([], 0);
  let cur_stage_idx = -1;
  const _bind$3 = df.instructions;
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$4) {
      const inst = _bind$5[_];
      const _bind$6 = inst.kind;
      if (_bind$6.$tag === 0) {
        const _From = _bind$6;
        const _spec = _From._0;
        const idx = stages.len;
        const _bind$7 = _spec.alias_name;
        if (_bind$7 === undefined) {
        } else {
          const _Some = _bind$7;
          const _alias_raw = _Some;
          const key = _M0MPC16string6String9to__lower(_alias_raw);
          const _bind$8 = _M0MPB3Map3getGsiE(alias_first_line, key);
          if (_bind$8 === undefined) {
            _M0MPB3Map3setGsiE(alias_to_index, key, idx);
            _M0MPB3Map3setGsiE(alias_first_line, key, inst.span.start_line);
          } else {
            const _Some$2 = _bind$8;
            const _first_line = _Some$2;
            _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(duplicate_aliases, { _0: _alias_raw, _1: _first_line, _2: inst.span.start_line });
          }
        }
        _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(stages, new _M0TP313STW135_2d202612moondocklint3ast10BuildStage(idx, _spec.alias_name, _spec, inst.span, new _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast11InstructionE([], 0)));
        cur_stage_idx = idx;
      } else {
        if (cur_stage_idx < 0) {
          _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(global_args, inst);
        } else {
          const _bind$7 = cur_stage_idx;
          if (_bind$7 < 0 || _bind$7 >= stages.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(stages.buf[_bind$7].instructions, inst);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const edges = new _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast9StageEdgeE([], 0);
  const invalid_from_refs = new _M0TPB5ArrayGUisiEE([], 0);
  const _bind$6 = stages.len;
  const _bind$7 = stages.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$6) {
      const st = _bind$7[_];
      const idx = st.index;
      const _bind$8 = st.from_spec.tag;
      if (_bind$8 === undefined) {
        const _bind$9 = st.from_spec.digest;
        if (_bind$9 === undefined) {
          const base_key = _M0MPC16string6String9to__lower(st.from_spec.image);
          const _bind$10 = _M0MPB3Map3getGsiE(alias_to_index, base_key);
          if (_bind$10 === undefined) {
          } else {
            const _Some = _bind$10;
            const _prev_idx = _Some;
            if (_prev_idx < idx) {
              const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p = "FROM ";
              _string_builder.val = `${_string_builder.val}${_p}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder, st.from_spec.image);
              _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(edges, new _M0TP313STW135_2d202612moondocklint3ast9StageEdge(_prev_idx, idx, _string_builder.val, st.span.start_line));
            }
          }
        }
      }
      const _bind$9 = st.instructions;
      const _bind$10 = _bind$9.len;
      const _bind$11 = _bind$9.buf;
      let _tmp$3 = 0;
      while (true) {
        const _$2 = _tmp$3;
        if (_$2 < _bind$10) {
          const inst = _bind$11[_$2];
          const _bind$12 = inst.kind;
          let copy_opt;
          switch (_bind$12.$tag) {
            case 2: {
              const _Copy = _bind$12;
              const _spec = _Copy._0;
              copy_opt = _spec;
              break;
            }
            case 3: {
              const _Add = _bind$12;
              const _spec$2 = _Add._0;
              copy_opt = _spec$2;
              break;
            }
            default: {
              copy_opt = undefined;
            }
          }
          if (copy_opt === undefined) {
          } else {
            const _Some = copy_opt;
            const _spec$3 = _Some;
            const _bind$13 = _spec$3.from_stage;
            if (_bind$13 === undefined) {
            } else {
              const _Some$2 = _bind$13;
              const _ref_raw = _Some$2;
              const _bind$14 = _M0FP313STW135_2d202612moondocklint5graph18parse__nonneg__int(_ref_raw);
              if (_bind$14 === undefined) {
                const key = _M0MPC16string6String9to__lower(_ref_raw);
                const _bind$15 = _M0MPB3Map3getGsiE(alias_to_index, key);
                if (_bind$15 === undefined) {
                  if (!_M0FP313STW135_2d202612moondocklint5graph28looks__like__external__image(_ref_raw) && !_M0MPC16string6String11has__prefix(_ref_raw, _M0FP313STW135_2d202612moondocklint5graph7analyzeN6recordS934)) {
                    _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(invalid_from_refs, { _0: idx, _1: _ref_raw, _2: inst.span.start_line });
                  }
                } else {
                  const _Some$3 = _bind$15;
                  const _target_idx = _Some$3;
                  if (_target_idx < idx) {
                    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                    const _p = "COPY --from=";
                    _string_builder.val = `${_string_builder.val}${_p}`;
                    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _ref_raw);
                    _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(edges, new _M0TP313STW135_2d202612moondocklint3ast9StageEdge(_target_idx, idx, _string_builder.val, inst.span.start_line));
                  } else {
                    _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(invalid_from_refs, { _0: idx, _1: _ref_raw, _2: inst.span.start_line });
                  }
                }
              } else {
                const _Some$3 = _bind$14;
                const _ref_idx = _Some$3;
                if (_ref_idx < idx && _ref_idx < stages.len) {
                  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  const _p = "COPY --from=";
                  _string_builder.val = `${_string_builder.val}${_p}`;
                  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _ref_raw);
                  _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(edges, new _M0TP313STW135_2d202612moondocklint3ast9StageEdge(_ref_idx, idx, _string_builder.val, inst.span.start_line));
                } else {
                  _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(invalid_from_refs, { _0: idx, _1: _ref_raw, _2: inst.span.start_line });
                }
              }
            }
          }
          _tmp$3 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const reachable_stages = new _M0TPB5ArrayGiE([], 0);
  const unused_stages = new _M0TPB5ArrayGiE([], 0);
  if (!(stages.len === 0)) {
    const final_idx = stages.len - 1 | 0;
    const queue = new _M0TPB5ArrayGiE([final_idx], 1);
    _M0MPC15array5Array4pushGiE(reachable_stages, final_idx);
    let head = 0;
    while (true) {
      if (head < queue.len) {
        const _bind$8 = head;
        if (_bind$8 < 0 || _bind$8 >= queue.len) {
          $panic();
        }
        const cur = queue.buf[_bind$8];
        head = head + 1 | 0;
        const _bind$9 = edges.len;
        const _bind$10 = edges.buf;
        let _tmp$3 = 0;
        while (true) {
          const _ = _tmp$3;
          if (_ < _bind$9) {
            const e = _bind$10[_];
            if (e.consumer_stage === cur && !_M0FP313STW135_2d202612moondocklint5graph13contains__int(reachable_stages, e.provider_stage)) {
              _M0MPC15array5Array4pushGiE(reachable_stages, e.provider_stage);
              _M0MPC15array5Array4pushGiE(queue, e.provider_stage);
            }
            _tmp$3 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        continue;
      } else {
        break;
      }
    }
    const _bind$8 = stages.len;
    const _bind$9 = stages.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$8) {
        const st = _bind$9[_];
        if (!_M0FP313STW135_2d202612moondocklint5graph13contains__int(reachable_stages, st.index)) {
          _M0MPC15array5Array4pushGiE(unused_stages, st.index);
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return new _M0TP313STW135_2d202612moondocklint3ast10StageGraph(global_args, stages, edges, reachable_stages, unused_stages, duplicate_aliases, invalid_from_refs);
}
function _M0FP313STW135_2d202612moondocklint5graph19format__from__image(spec) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = spec.image;
  buf.val = `${buf.val}${_p}`;
  const _bind = spec.tag;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _t = _Some;
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 58);
    buf.val = `${buf.val}${_t}`;
  }
  const _bind$2 = spec.digest;
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _d = _Some;
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 64);
    buf.val = `${buf.val}${_d}`;
  }
  return buf.val;
}
function _M0FP313STW135_2d202612moondocklint5graph15escape__mermaid(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 34) {
        const _p = "'";
        buf.val = `${buf.val}${_p}`;
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP313STW135_2d202612moondocklint5graph15render__mermaid(graph) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "flowchart LR\n";
  buf.val = `${buf.val}${_p}`;
  const _p$2 = graph.stages;
  if (_p$2.len === 0) {
    const _p$3 = "  empty[\"No FROM stages\"]\n";
    buf.val = `${buf.val}${_p$3}`;
    return buf.val;
  }
  const last_idx = graph.stages.len - 1 | 0;
  const _bind = graph.stages;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const st = _bind$3[_];
      const _bind$4 = st.alias_name;
      let title;
      if (_bind$4 === undefined) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$3 = "stage ";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, st.index);
        title = _string_builder.val;
      } else {
        const _Some = _bind$4;
        const _a = _Some;
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$3 = "stage ";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, st.index);
        const _p$4 = ": ";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _a);
        title = _string_builder.val;
      }
      const img = _M0FP313STW135_2d202612moondocklint5graph15escape__mermaid(_M0FP313STW135_2d202612moondocklint5graph19format__from__image(st.from_spec));
      const suffix = st.index === last_idx ? " (final)" : _M0FP313STW135_2d202612moondocklint5graph13contains__int(graph.unused_stages, st.index) ? " (unused)" : "";
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$3 = "  S";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, st.index);
      const _p$4 = "[\"";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, title);
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, suffix);
      const _p$5 = "\\n";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, img);
      const _p$6 = "\"]\n";
      _string_builder.val = `${_string_builder.val}${_p$6}`;
      const _p$7 = _string_builder.val;
      buf.val = `${buf.val}${_p$7}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = graph.edges;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const e = _bind$6[_];
      const label = _M0FP313STW135_2d202612moondocklint5graph15escape__mermaid(e.reason);
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$3 = "  S";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, e.provider_stage);
      const _p$4 = " -->|\"";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, label);
      const _p$5 = "\"| S";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, e.consumer_stage);
      const _p$6 = "\n";
      _string_builder.val = `${_string_builder.val}${_p$6}`;
      const _p$7 = _string_builder.val;
      buf.val = `${buf.val}${_p$7}`;
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$3 = "  style S";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, last_idx);
  const _p$4 = " fill:#dcfce7,stroke:#16a34a,stroke-width:2px\n";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  const _p$5 = _string_builder.val;
  buf.val = `${buf.val}${_p$5}`;
  const _bind$7 = graph.unused_stages;
  const _bind$8 = _bind$7.len;
  const _bind$9 = _bind$7.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$8) {
      const u = _bind$9[_];
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$6 = "  style S";
      _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, u);
      const _p$7 = " fill:#fef3c7,stroke:#d97706,stroke-dasharray: 5 5\n";
      _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
      const _p$8 = _string_builder$2.val;
      buf.val = `${buf.val}${_p$8}`;
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP313STW135_2d202612moondocklint5graph11escape__xml(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 38: {
          const _p = "&amp;";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 60: {
          const _p$2 = "&lt;";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        case 62: {
          const _p$3 = "&gt;";
          buf.val = `${buf.val}${_p$3}`;
          break;
        }
        case 34: {
          const _p$4 = "&quot;";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        case 39: {
          const _p$5 = "&#39;";
          buf.val = `${buf.val}${_p$5}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP313STW135_2d202612moondocklint5graph15truncate__label(s, max_len) {
  const chars = _M0MPC16string6String9to__array(s);
  if (chars.len <= max_len) {
    return s;
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = 0;
  while (true) {
    if (i < (max_len - 1 | 0)) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, chars.buf[_bind]);
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 8230);
  return buf.val;
}
function _M0FP313STW135_2d202612moondocklint5graph11render__svg(graph) {
  const count = graph.stages.len;
  if (count === 0) {
    return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"360\" height=\"80\"><rect width=\"360\" height=\"80\" rx=\"10\" fill=\"#0f172a\"/><text x=\"180\" y=\"45\" fill=\"#94a3b8\" font-family=\"monospace\" font-size=\"13\" text-anchor=\"middle\">No FROM build stages found</text></svg>";
  }
  const width = (56 + (Math.imul(count, 210) | 0) | 0) + (Math.imul(count - 1 | 0, 64) | 0) | 0;
  const height = 160 + (graph.edges.len > 1 ? 42 : 18) | 0;
  const last_idx = count - 1 | 0;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, width);
  const _p$2 = " ";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, height);
  const _p$3 = "\" width=\"";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, width);
  const _p$4 = "\" height=\"";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, height);
  const _p$5 = "\">";
  _string_builder.val = `${_string_builder.val}${_p$5}`;
  const _p$6 = _string_builder.val;
  buf.val = `${buf.val}${_p$6}`;
  const _p$7 = "<defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#38bdf8\"/></marker></defs>";
  buf.val = `${buf.val}${_p$7}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$8 = "<rect width=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, width);
  const _p$9 = "\" height=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, height);
  const _p$10 = "\" rx=\"12\" fill=\"#0f172a\"/>";
  _string_builder$2.val = `${_string_builder$2.val}${_p$10}`;
  const _p$11 = _string_builder$2.val;
  buf.val = `${buf.val}${_p$11}`;
  let edge_idx = 0;
  const _bind = graph.edges;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const e = _bind$3[_];
      const x1 = (28 + (Math.imul(e.provider_stage, 274) | 0) | 0) + 210 | 0;
      const x2 = 28 + (Math.imul(e.consumer_stage, 274) | 0) | 0;
      const span = e.consumer_stage - e.provider_stage | 0;
      if (span === 1) {
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$12 = "<line x1=\"";
        _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, x1);
        const _p$13 = "\" y1=\"";
        _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, 80);
        const _p$14 = "\" x2=\"";
        _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, x2 - 4 | 0);
        const _p$15 = "\" y2=\"";
        _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, 80);
        const _p$16 = "\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow)\"/>";
        _string_builder$3.val = `${_string_builder$3.val}${_p$16}`;
        const _p$17 = _string_builder$3.val;
        buf.val = `${buf.val}${_p$17}`;
        const mx = (x1 + x2 | 0) / 2 | 0;
        const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$18 = "<text x=\"";
        _string_builder$4.val = `${_string_builder$4.val}${_p$18}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, mx);
        const _p$19 = "\" y=\"";
        _string_builder$4.val = `${_string_builder$4.val}${_p$19}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, 72);
        const _p$20 = "\" fill=\"#7dd3fc\" font-family=\"monospace\" font-size=\"10\" text-anchor=\"middle\">";
        _string_builder$4.val = `${_string_builder$4.val}${_p$20}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP313STW135_2d202612moondocklint5graph11escape__xml(_M0FP313STW135_2d202612moondocklint5graph15truncate__label(e.reason, 18)));
        const _p$21 = "</text>";
        _string_builder$4.val = `${_string_builder$4.val}${_p$21}`;
        const _p$22 = _string_builder$4.val;
        buf.val = `${buf.val}${_p$22}`;
      } else {
        const mid_x = (x1 + x2 | 0) / 2 | 0;
        const arc_y = 138 + (Math.imul(edge_idx % 2 | 0, 16) | 0) | 0;
        const sx = (28 + (Math.imul(e.provider_stage, 274) | 0) | 0) + 105 | 0;
        const ex = (28 + (Math.imul(e.consumer_stage, 274) | 0) | 0) + 105 | 0;
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$12 = "<path d=\"M ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, sx);
        const _p$13 = " ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, 114);
        const _p$14 = " Q ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, mid_x);
        const _p$15 = " ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, arc_y + 18 | 0);
        const _p$16 = " ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$16}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, ex);
        const _p$17 = " ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, 118);
        const _p$18 = "\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#arrow)\"/>";
        _string_builder$3.val = `${_string_builder$3.val}${_p$18}`;
        const _p$19 = _string_builder$3.val;
        buf.val = `${buf.val}${_p$19}`;
        const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$20 = "<text x=\"";
        _string_builder$4.val = `${_string_builder$4.val}${_p$20}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, mid_x);
        const _p$21 = "\" y=\"";
        _string_builder$4.val = `${_string_builder$4.val}${_p$21}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, arc_y + 10 | 0);
        const _p$22 = "\" fill=\"#7dd3fc\" font-family=\"monospace\" font-size=\"10\" text-anchor=\"middle\">";
        _string_builder$4.val = `${_string_builder$4.val}${_p$22}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP313STW135_2d202612moondocklint5graph11escape__xml(_M0FP313STW135_2d202612moondocklint5graph15truncate__label(e.reason, 22)));
        const _p$23 = "</text>";
        _string_builder$4.val = `${_string_builder$4.val}${_p$23}`;
        const _p$24 = _string_builder$4.val;
        buf.val = `${buf.val}${_p$24}`;
      }
      edge_idx = edge_idx + 1 | 0;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = graph.stages;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const st = _bind$6[_];
      const x = 28 + (Math.imul(st.index, 274) | 0) | 0;
      const is_final = st.index === last_idx;
      const is_unused = _M0FP313STW135_2d202612moondocklint5graph13contains__int(graph.unused_stages, st.index);
      let fill;
      let stroke;
      let dash;
      let badge;
      _L: {
        if (is_final) {
          fill = "#052e16";
          stroke = "#22c55e";
          dash = "";
          badge = "FINAL";
          break _L;
        } else {
          if (is_unused) {
            fill = "#451a03";
            stroke = "#f59e0b";
            dash = " stroke-dasharray=\"5,4\"";
            badge = "UNUSED";
            break _L;
          } else {
            const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$12 = "STAGE ";
            _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, st.index);
            fill = "#1e293b";
            stroke = "#64748b";
            dash = "";
            badge = _string_builder$3.val;
            break _L;
          }
        }
      }
      const badge_color = is_final ? "#4ade80" : is_unused ? "#fbbf24" : "#94a3b8";
      const _bind$7 = st.alias_name;
      let name;
      if (_bind$7 === undefined) {
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$12 = "stage-";
        _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, st.index);
        name = _string_builder$3.val;
      } else {
        const _Some = _bind$7;
        const _a = _Some;
        name = _M0FP313STW135_2d202612moondocklint5graph11escape__xml(_M0FP313STW135_2d202612moondocklint5graph15truncate__label(_a, 18));
      }
      const img = _M0FP313STW135_2d202612moondocklint5graph11escape__xml(_M0FP313STW135_2d202612moondocklint5graph15truncate__label(_M0FP313STW135_2d202612moondocklint5graph19format__from__image(st.from_spec), 26));
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$12 = "<rect x=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, x);
      const _p$13 = "\" y=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, 46);
      const _p$14 = "\" width=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, 210);
      const _p$15 = "\" height=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, 68);
      const _p$16 = "\" rx=\"10\" fill=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$16}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, fill);
      const _p$17 = "\" stroke=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, stroke);
      const _p$18 = "\" stroke-width=\"2\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$18}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, dash);
      const _p$19 = "/>";
      _string_builder$3.val = `${_string_builder$3.val}${_p$19}`;
      const _p$20 = _string_builder$3.val;
      buf.val = `${buf.val}${_p$20}`;
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$21 = "<text x=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$21}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, x + 12 | 0);
      const _p$22 = "\" y=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$22}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, 66);
      const _p$23 = "\" fill=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$23}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, badge_color);
      const _p$24 = "\" font-family=\"monospace\" font-size=\"10\" font-weight=\"bold\">";
      _string_builder$4.val = `${_string_builder$4.val}${_p$24}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, badge);
      const _p$25 = "</text>";
      _string_builder$4.val = `${_string_builder$4.val}${_p$25}`;
      const _p$26 = _string_builder$4.val;
      buf.val = `${buf.val}${_p$26}`;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$27 = "<text x=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$27}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, (x + 210 | 0) - 12 | 0);
      const _p$28 = "\" y=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$28}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, 66);
      const _p$29 = "\" fill=\"#94a3b8\" font-family=\"monospace\" font-size=\"10\" text-anchor=\"end\">L";
      _string_builder$5.val = `${_string_builder$5.val}${_p$29}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, st.span.start_line);
      const _p$30 = "</text>";
      _string_builder$5.val = `${_string_builder$5.val}${_p$30}`;
      const _p$31 = _string_builder$5.val;
      buf.val = `${buf.val}${_p$31}`;
      const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$32 = "<text x=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$32}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, x + 12 | 0);
      const _p$33 = "\" y=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$33}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, 86);
      const _p$34 = "\" fill=\"#f8fafc\" font-family=\"system-ui,sans-serif\" font-size=\"13\" font-weight=\"bold\">";
      _string_builder$6.val = `${_string_builder$6.val}${_p$34}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, name);
      const _p$35 = "</text>";
      _string_builder$6.val = `${_string_builder$6.val}${_p$35}`;
      const _p$36 = _string_builder$6.val;
      buf.val = `${buf.val}${_p$36}`;
      const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$37 = "<text x=\"";
      _string_builder$7.val = `${_string_builder$7.val}${_p$37}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$7, x + 12 | 0);
      const _p$38 = "\" y=\"";
      _string_builder$7.val = `${_string_builder$7.val}${_p$38}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$7, 102);
      const _p$39 = "\" fill=\"#cbd5e1\" font-family=\"monospace\" font-size=\"11\">";
      _string_builder$7.val = `${_string_builder$7.val}${_p$39}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, img);
      const _p$40 = "</text>";
      _string_builder$7.val = `${_string_builder$7.val}${_p$40}`;
      const _p$41 = _string_builder$7.val;
      buf.val = `${buf.val}${_p$41}`;
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$12 = "</svg>";
  buf.val = `${buf.val}${_p$12}`;
  return buf.val;
}
function _M0FP313STW135_2d202612moondocklint6parser12split__lines(input) {
  const chars = _M0MPC16string6String9to__array(input);
  const lines = new _M0TPB5ArrayGsE([], 0);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = 0;
  const n = chars.len;
  while (true) {
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const c = chars.buf[_bind];
      if (c === 13) {
        _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(lines, buf.val);
        buf.val = "";
        let _tmp;
        if ((i + 1 | 0) < n) {
          const _bind$2 = i + 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          _tmp = chars.buf[_bind$2] === 10;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          i = i + 2 | 0;
        } else {
          i = i + 1 | 0;
        }
      } else {
        if (c === 10) {
          _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(lines, buf.val);
          buf.val = "";
          i = i + 1 | 0;
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
          i = i + 1 | 0;
        }
      }
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(lines, buf.val);
  return lines;
}
function _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(chars, start, end) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = start;
  while (true) {
    if (i < end) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, chars.buf[_bind]);
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP313STW135_2d202612moondocklint6parser6is__ws(c) {
  return c === 32 || (c === 9 || (c === 13 || c === 10));
}
function _M0FP313STW135_2d202612moondocklint6parser8trim__ws(s) {
  const chars = _M0MPC16string6String9to__array(s);
  let start = 0;
  let end = chars.len;
  while (true) {
    let _tmp;
    if (start < end) {
      const _bind = start;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp = _M0FP313STW135_2d202612moondocklint6parser6is__ws(chars.buf[_bind]);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      start = start + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (end > start) {
      const _bind = end - 1 | 0;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp = _M0FP313STW135_2d202612moondocklint6parser6is__ws(chars.buf[_bind]);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      end = end - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(chars, start, end);
}
function _M0FP313STW135_2d202612moondocklint6parser15trim__right__ws(s) {
  const chars = _M0MPC16string6String9to__array(s);
  let end = chars.len;
  while (true) {
    let _tmp;
    if (end > 0) {
      const _bind = end - 1 | 0;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp = _M0FP313STW135_2d202612moondocklint6parser6is__ws(chars.buf[_bind]);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      end = end - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(chars, 0, end);
}
function _M0FP313STW135_2d202612moondocklint6parser20split__shell__tokens(s) {
  const chars = _M0MPC16string6String9to__array(s);
  const n = chars.len;
  const tokens = new _M0TPB5ArrayGsE([], 0);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let in_token = false;
  let quote = -1;
  let i = 0;
  while (true) {
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const c = chars.buf[_bind];
      const _bind$2 = quote;
      if (_bind$2 === -1) {
        if (_M0FP313STW135_2d202612moondocklint6parser6is__ws(c)) {
          if (in_token) {
            _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(tokens, buf.val);
            buf.val = "";
            in_token = false;
          }
          i = i + 1 | 0;
        } else {
          if (c === 34 || c === 39) {
            quote = c;
            in_token = true;
            i = i + 1 | 0;
          } else {
            if (c === 92 && (i + 1 | 0) < n) {
              const _bind$3 = i + 1 | 0;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              _M0IPB13StringBuilderPB6Logger11write__char(buf, chars.buf[_bind$3]);
              in_token = true;
              i = i + 2 | 0;
            } else {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
              in_token = true;
              i = i + 1 | 0;
            }
          }
        }
      } else {
        const _Some = _bind$2;
        const _q = _Some;
        if (c === 92 && (_q === 34 && (i + 1 | 0) < n)) {
          const _bind$3 = i + 1 | 0;
          if (_bind$3 < 0 || _bind$3 >= chars.len) {
            $panic();
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, chars.buf[_bind$3]);
          i = i + 2 | 0;
        } else {
          if (c === _q) {
            quote = -1;
            i = i + 1 | 0;
          } else {
            _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
            i = i + 1 | 0;
          }
        }
      }
      continue;
    } else {
      break;
    }
  }
  if (in_token) {
    _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(tokens, buf.val);
  }
  return tokens;
}
function _M0FP313STW135_2d202612moondocklint6parser18parse__exec__array(raw) {
  const s = _M0FP313STW135_2d202612moondocklint6parser8trim__ws(raw);
  const chars = _M0MPC16string6String9to__array(s);
  const n = chars.len;
  let _tmp;
  if (n < 2) {
    _tmp = true;
  } else {
    let _tmp$2;
    if (0 >= chars.len) {
      $panic();
    }
    if (chars.buf[0] !== 91) {
      _tmp$2 = true;
    } else {
      const _bind = n - 1 | 0;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp$2 = chars.buf[_bind] !== 93;
    }
    _tmp = _tmp$2;
  }
  if (_tmp) {
    return undefined;
  }
  const result = new _M0TPB5ArrayGsE([], 0);
  let i = 1;
  const end = n - 1 | 0;
  while (true) {
    let _tmp$2;
    if (i < end) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp$2 = _M0FP313STW135_2d202612moondocklint6parser6is__ws(chars.buf[_bind]);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (i === end) {
    return result;
  }
  while (true) {
    if (i < end) {
      while (true) {
        let _tmp$2;
        if (i < end) {
          const _bind = i;
          if (_bind < 0 || _bind >= chars.len) {
            $panic();
          }
          _tmp$2 = _M0FP313STW135_2d202612moondocklint6parser6is__ws(chars.buf[_bind]);
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          i = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$2;
      if (i >= end) {
        _tmp$2 = true;
      } else {
        const _bind = i;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        _tmp$2 = chars.buf[_bind] !== 34;
      }
      if (_tmp$2) {
        return undefined;
      }
      i = i + 1 | 0;
      const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      let closed = false;
      while (true) {
        if (i < end) {
          const _bind = i;
          if (_bind < 0 || _bind >= chars.len) {
            $panic();
          }
          const c = chars.buf[_bind];
          if (c === 92) {
            if ((i + 1 | 0) >= end) {
              return undefined;
            }
            const _bind$2 = i + 1 | 0;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            const next = chars.buf[_bind$2];
            switch (next) {
              case 34: {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
                break;
              }
              case 92: {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 92);
                break;
              }
              case 47: {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 47);
                break;
              }
              case 110: {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
                break;
              }
              case 114: {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 13);
                break;
              }
              case 116: {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
                break;
              }
              default: {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 92);
                _M0IPB13StringBuilderPB6Logger11write__char(buf, next);
              }
            }
            i = i + 2 | 0;
          } else {
            if (c === 34) {
              closed = true;
              i = i + 1 | 0;
              break;
            } else {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
              i = i + 1 | 0;
            }
          }
          continue;
        } else {
          break;
        }
      }
      if (!closed) {
        return undefined;
      }
      _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(result, buf.val);
      while (true) {
        let _tmp$3;
        if (i < end) {
          const _bind = i;
          if (_bind < 0 || _bind >= chars.len) {
            $panic();
          }
          _tmp$3 = _M0FP313STW135_2d202612moondocklint6parser6is__ws(chars.buf[_bind]);
        } else {
          _tmp$3 = false;
        }
        if (_tmp$3) {
          i = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (i < end) {
        const _bind = i;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind] === 44) {
          i = i + 1 | 0;
        } else {
          return undefined;
        }
      }
      continue;
    } else {
      break;
    }
  }
  return result;
}
function _M0FP313STW135_2d202612moondocklint6parser20parse__command__form(raw) {
  const _bind = _M0FP313STW135_2d202612moondocklint6parser18parse__exec__array(raw);
  if (_bind === undefined) {
    return new _M0DTP313STW135_2d202612moondocklint3ast11CommandForm5Shell(_M0FP313STW135_2d202612moondocklint6parser8trim__ws(raw));
  } else {
    const _Some = _bind;
    const _arr = _Some;
    return new _M0DTP313STW135_2d202612moondocklint3ast11CommandForm4Exec(_arr);
  }
}
function _M0FP313STW135_2d202612moondocklint6parser21split__leading__flags(raw) {
  const chars = _M0MPC16string6String9to__array(raw);
  const n = chars.len;
  const flags = new _M0TPB5ArrayGsE([], 0);
  let i = 0;
  while (true) {
    if (i < n) {
      while (true) {
        let _tmp;
        if (i < n) {
          const _bind = i;
          if (_bind < 0 || _bind >= chars.len) {
            $panic();
          }
          _tmp = _M0FP313STW135_2d202612moondocklint6parser6is__ws(chars.buf[_bind]);
        } else {
          _tmp = false;
        }
        if (_tmp) {
          i = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp;
      if ((i + 1 | 0) < n) {
        let _tmp$2;
        const _bind = i;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind] === 45) {
          const _bind$2 = i + 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          _tmp$2 = chars.buf[_bind$2] === 45;
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        const start = i;
        let quote = -1;
        while (true) {
          if (i < n) {
            const _bind = i;
            if (_bind < 0 || _bind >= chars.len) {
              $panic();
            }
            const c = chars.buf[_bind];
            const _bind$2 = quote;
            if (_bind$2 === -1) {
              if (_M0FP313STW135_2d202612moondocklint6parser6is__ws(c)) {
                break;
              } else {
                if (c === 34 || c === 39) {
                  quote = c;
                  i = i + 1 | 0;
                } else {
                  i = i + 1 | 0;
                }
              }
            } else {
              const _Some = _bind$2;
              const _q = _Some;
              if (c === _q) {
                quote = -1;
              }
              i = i + 1 | 0;
            }
            continue;
          } else {
            break;
          }
        }
        const flag = _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(chars, start, i);
        if (flag === "--") {
          break;
        }
        _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(flags, flag);
      } else {
        break;
      }
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp = _M0FP313STW135_2d202612moondocklint6parser6is__ws(chars.buf[_bind]);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return { _0: flags, _1: _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(chars, i, n) };
}
function _M0FP313STW135_2d202612moondocklint6parser25split__keyword__and__args(text) {
  const trimmed = _M0FP313STW135_2d202612moondocklint6parser8trim__ws(text);
  const chars = _M0MPC16string6String9to__array(trimmed);
  const n = chars.len;
  let i = 0;
  while (true) {
    let _tmp;
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp = !_M0FP313STW135_2d202612moondocklint6parser6is__ws(chars.buf[_bind]);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const kw = _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(chars, 0, i);
  while (true) {
    let _tmp;
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp = _M0FP313STW135_2d202612moondocklint6parser6is__ws(chars.buf[_bind]);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const args = _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(chars, i, n);
  return { _0: kw, _1: args };
}
function _M0FP313STW135_2d202612moondocklint6parser16parse__directive(line, line_num) {
  const trimmed = _M0FP313STW135_2d202612moondocklint6parser8trim__ws(line);
  if (!_M0MPC16string6String11has__prefix(trimmed, _M0FP313STW135_2d202612moondocklint6parser16parse__directiveN6recordS1251)) {
    return undefined;
  }
  const chars = _M0MPC16string6String9to__array(trimmed);
  const rest = _M0FP313STW135_2d202612moondocklint6parser8trim__ws(_M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(chars, 1, chars.len));
  const rest_chars = _M0MPC16string6String9to__array(rest);
  let eq_idx = -1;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < rest_chars.len) {
      if (i < 0 || i >= rest_chars.len) {
        $panic();
      }
      if (rest_chars.buf[i] === 61) {
        eq_idx = i;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (eq_idx <= 0) {
    return undefined;
  }
  const name = _M0MPC16string6String9to__lower(_M0FP313STW135_2d202612moondocklint6parser8trim__ws(_M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(rest_chars, 0, eq_idx)));
  const value = _M0FP313STW135_2d202612moondocklint6parser8trim__ws(_M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(rest_chars, eq_idx + 1 | 0, rest_chars.len));
  return name === "syntax" || (name === "escape" || name === "check") ? new _M0TP313STW135_2d202612moondocklint3ast9Directive(name, value, line_num) : undefined;
}
function _M0FP313STW135_2d202612moondocklint6parser22parse__ignore__comment(line) {
  const trimmed = _M0FP313STW135_2d202612moondocklint6parser8trim__ws(line);
  if (!_M0MPC16string6String11has__prefix(trimmed, _M0FP313STW135_2d202612moondocklint6parser22parse__ignore__commentN6recordS1263)) {
    return new _M0TPB5ArrayGsE([], 0);
  }
  const chars = _M0MPC16string6String9to__array(trimmed);
  const body = _M0FP313STW135_2d202612moondocklint6parser8trim__ws(_M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(chars, 1, chars.len));
  const lower = _M0MPC16string6String9to__lower(body);
  const prefix_len = _M0MPC16string6String11has__prefix(lower, _M0FP313STW135_2d202612moondocklint6parser22parse__ignore__commentN6recordS1264) ? 20 : _M0MPC16string6String11has__prefix(lower, _M0FP313STW135_2d202612moondocklint6parser22parse__ignore__commentN6recordS1265) ? 21 : _M0MPC16string6String11has__prefix(lower, _M0FP313STW135_2d202612moondocklint6parser22parse__ignore__commentN6recordS1266) ? 16 : -1;
  if (prefix_len < 0) {
    return new _M0TPB5ArrayGsE([], 0);
  }
  const body_chars = _M0MPC16string6String9to__array(body);
  const rules_part = _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(body_chars, prefix_len, body_chars.len);
  const rules = new _M0TPB5ArrayGsE([], 0);
  const cur = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = rules_part.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = rules_part.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = rules_part.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 44 || _M0FP313STW135_2d202612moondocklint6parser6is__ws(_decoded_char)) {
        const token = _M0MPC16string6String9to__upper(_M0FP313STW135_2d202612moondocklint6parser8trim__ws(cur.val));
        const _p = "";
        if (!(token === _p)) {
          _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(rules, token);
        }
        cur.val = "";
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(cur, _decoded_char);
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  const last = _M0MPC16string6String9to__upper(_M0FP313STW135_2d202612moondocklint6parser8trim__ws(cur.val));
  const _p = "";
  if (!(last === _p)) {
    _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(rules, last);
  }
  return rules;
}
function _M0FP313STW135_2d202612moondocklint6parser26detect__heredoc__delimiter(line) {
  const chars = _M0MPC16string6String9to__array(line);
  const n = chars.len;
  let i = 0;
  let quote = -1;
  while (true) {
    if ((i + 1 | 0) < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const c = chars.buf[_bind];
      const _bind$2 = quote;
      if (_bind$2 === -1) {
        if (c === 34 || c === 39) {
          quote = c;
          i = i + 1 | 0;
        } else {
          let _tmp;
          if (c === 60) {
            const _bind$3 = i + 1 | 0;
            if (_bind$3 < 0 || _bind$3 >= chars.len) {
              $panic();
            }
            _tmp = chars.buf[_bind$3] === 60;
          } else {
            _tmp = false;
          }
          if (_tmp) {
            let j = i + 2 | 0;
            let _tmp$2;
            if (j < n) {
              const _bind$3 = j;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              _tmp$2 = chars.buf[_bind$3] === 45;
            } else {
              _tmp$2 = false;
            }
            if (_tmp$2) {
              j = j + 1 | 0;
            }
            let _tmp$3;
            if (j >= n) {
              _tmp$3 = true;
            } else {
              const _bind$3 = j;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              _tmp$3 = chars.buf[_bind$3] === 60;
            }
            if (_tmp$3) {
              i = j + 1 | 0;
              continue;
            }
            let delim_quote = -1;
            let _tmp$4;
            if (j < n) {
              let _tmp$5;
              const _bind$3 = j;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              if (chars.buf[_bind$3] === 34) {
                _tmp$5 = true;
              } else {
                const _bind$4 = j;
                if (_bind$4 < 0 || _bind$4 >= chars.len) {
                  $panic();
                }
                _tmp$5 = chars.buf[_bind$4] === 39;
              }
              _tmp$4 = _tmp$5;
            } else {
              _tmp$4 = false;
            }
            if (_tmp$4) {
              const _bind$3 = j;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              delim_quote = chars.buf[_bind$3];
              j = j + 1 | 0;
            }
            const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            while (true) {
              if (j < n) {
                const _bind$3 = j;
                if (_bind$3 < 0 || _bind$3 >= chars.len) {
                  $panic();
                }
                const dc = chars.buf[_bind$3];
                const _bind$4 = delim_quote;
                if (_bind$4 === -1) {
                  if (_M0FP313STW135_2d202612moondocklint6parser6is__ws(dc) || (dc === 59 || (dc === 38 || (dc === 124 || dc === 41)))) {
                    break;
                  } else {
                    _M0IPB13StringBuilderPB6Logger11write__char(buf, dc);
                    j = j + 1 | 0;
                  }
                } else {
                  const _Some = _bind$4;
                  const _dq = _Some;
                  if (dc === _dq) {
                    break;
                  } else {
                    _M0IPB13StringBuilderPB6Logger11write__char(buf, dc);
                    j = j + 1 | 0;
                  }
                }
                continue;
              } else {
                break;
              }
            }
            const delim = buf.val;
            const _p = "";
            if (!(delim === _p)) {
              return delim;
            }
            i = j + 1 | 0;
          } else {
            i = i + 1 | 0;
          }
        }
      } else {
        const _Some = _bind$2;
        const _q = _Some;
        if (c === _q) {
          quote = -1;
        }
        i = i + 1 | 0;
      }
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP313STW135_2d202612moondocklint6parser24ends__with__continuation(line, escape_char) {
  const trimmed_right = _M0FP313STW135_2d202612moondocklint6parser15trim__right__ws(line);
  const chars = _M0MPC16string6String9to__array(trimmed_right);
  const n = chars.len;
  let _tmp;
  if (n === 0) {
    _tmp = true;
  } else {
    const _bind = n - 1 | 0;
    if (_bind < 0 || _bind >= chars.len) {
      $panic();
    }
    _tmp = chars.buf[_bind] !== escape_char;
  }
  if (_tmp) {
    return { _0: false, _1: line };
  }
  let count = 0;
  let i = n - 1 | 0;
  while (true) {
    let _tmp$2;
    if (i >= 0) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp$2 = chars.buf[_bind] === escape_char;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      count = count + 1 | 0;
      if (i === 0) {
        break;
      }
      i = i - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return (count % 2 | 0) === 1 ? { _0: true, _1: _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(chars, 0, n - 1 | 0) } : { _0: false, _1: line };
}
function _M0FP313STW135_2d202612moondocklint6parser17parse__image__ref(raw_ref) {
  const chars = _M0MPC16string6String9to__array(raw_ref);
  const n = chars.len;
  let at_idx = -1;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      if (chars.buf[i] === 64) {
        at_idx = i;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let before_at;
  let digest;
  _L: {
    if (at_idx >= 0) {
      before_at = _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(chars, 0, at_idx);
      digest = _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(chars, at_idx + 1 | 0, n);
      break _L;
    } else {
      before_at = raw_ref;
      digest = undefined;
      break _L;
    }
  }
  const bchars = _M0MPC16string6String9to__array(before_at);
  const bn = bchars.len;
  let last_slash = -1;
  let last_colon = -1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < bn) {
      if (i < 0 || i >= bchars.len) {
        $panic();
      }
      if (bchars.buf[i] === 47) {
        last_slash = i;
      } else {
        if (i < 0 || i >= bchars.len) {
          $panic();
        }
        if (bchars.buf[i] === 58) {
          last_colon = i;
        }
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (last_colon > last_slash) {
    const img = _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(bchars, 0, last_colon);
    const tag = _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(bchars, last_colon + 1 | 0, bn);
    return { _0: img, _1: tag, _2: digest };
  } else {
    return { _0: before_at, _1: undefined, _2: digest };
  }
}
function _M0FP313STW135_2d202612moondocklint6parser11parse__from(raw_args) {
  const _bind = _M0FP313STW135_2d202612moondocklint6parser21split__leading__flags(raw_args);
  const _flags = _bind._0;
  const _rest = _bind._1;
  let platform = undefined;
  const _bind$2 = _flags.len;
  const _bind$3 = _flags.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const f = _bind$3[_];
      if (_M0MPC16string6String11has__prefix(f, _M0FP313STW135_2d202612moondocklint6parser11parse__fromN6recordS1341)) {
        const fc = _M0MPC16string6String9to__array(f);
        platform = _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(fc, 11, fc.len);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const tokens = _M0FP313STW135_2d202612moondocklint6parser20split__shell__tokens(_rest);
  let image_raw;
  if (tokens.len > 0) {
    if (0 >= tokens.len) {
      $panic();
    }
    image_raw = tokens.buf[0];
  } else {
    image_raw = "";
  }
  let alias_name = undefined;
  let _tmp$2;
  if (tokens.len >= 3) {
    if (1 >= tokens.len) {
      $panic();
    }
    _tmp$2 = _M0MPC16string6String9to__upper(tokens.buf[1]) === "AS";
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    if (2 >= tokens.len) {
      $panic();
    }
    alias_name = tokens.buf[2];
  }
  const _bind$4 = _M0FP313STW135_2d202612moondocklint6parser17parse__image__ref(image_raw);
  const _image = _bind$4._0;
  const _tag = _bind$4._1;
  const _digest = _bind$4._2;
  return new _M0TP313STW135_2d202612moondocklint3ast8FromSpec(platform, _image, _tag, _digest, alias_name);
}
function _M0FP313STW135_2d202612moondocklint6parser20parse__copy__or__add(raw_args, is_heredoc) {
  const _bind = _M0FP313STW135_2d202612moondocklint6parser21split__leading__flags(raw_args);
  const _flags = _bind._0;
  const _rest = _bind._1;
  let from_stage = undefined;
  let chown = undefined;
  let chmod = undefined;
  let link = false;
  const _bind$2 = _flags.len;
  const _bind$3 = _flags.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const f = _bind$3[_];
      if (_M0MPC16string6String11has__prefix(f, _M0FP313STW135_2d202612moondocklint6parser20parse__copy__or__addN6recordS1360)) {
        const fc = _M0MPC16string6String9to__array(f);
        from_stage = _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(fc, 7, fc.len);
      } else {
        if (_M0MPC16string6String11has__prefix(f, _M0FP313STW135_2d202612moondocklint6parser20parse__copy__or__addN6recordS1361)) {
          const fc = _M0MPC16string6String9to__array(f);
          chown = _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(fc, 8, fc.len);
        } else {
          if (_M0MPC16string6String11has__prefix(f, _M0FP313STW135_2d202612moondocklint6parser20parse__copy__or__addN6recordS1362)) {
            const fc = _M0MPC16string6String9to__array(f);
            chmod = _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(fc, 8, fc.len);
          } else {
            if (f === "--link" || f === "--link=true") {
              link = true;
            }
          }
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let header;
  if (is_heredoc) {
    const lines = _M0FP313STW135_2d202612moondocklint6parser12split__lines(_rest);
    if (lines.len > 0) {
      if (0 >= lines.len) {
        $panic();
      }
      header = lines.buf[0];
    } else {
      header = _rest;
    }
  } else {
    header = _rest;
  }
  const _bind$4 = _M0FP313STW135_2d202612moondocklint6parser18parse__exec__array(header);
  let items;
  if (_bind$4 === undefined) {
    items = _M0FP313STW135_2d202612moondocklint6parser20split__shell__tokens(header);
  } else {
    const _Some = _bind$4;
    items = _Some;
  }
  const sources = new _M0TPB5ArrayGsE([], 0);
  let dest;
  if (items.len >= 2) {
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < (items.len - 1 | 0)) {
        if (i < 0 || i >= items.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(sources, items.buf[i]);
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$5 = items.len - 1 | 0;
    if (_bind$5 < 0 || _bind$5 >= items.len) {
      $panic();
    }
    dest = items.buf[_bind$5];
  } else {
    if (items.len === 1) {
      if (0 >= items.len) {
        $panic();
      }
      dest = items.buf[0];
    } else {
      dest = "";
    }
  }
  return new _M0TP313STW135_2d202612moondocklint3ast8CopySpec(from_stage, chown, chmod, link, sources, dest, is_heredoc);
}
function _M0FP313STW135_2d202612moondocklint6parser15find__eq__index(s) {
  const chars = _M0MPC16string6String9to__array(s);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < chars.len) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      if (chars.buf[i] === 61) {
        return i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return -1;
}
function _M0FP313STW135_2d202612moondocklint6parser16parse__kv__pairs(raw) {
  const tokens = _M0FP313STW135_2d202612moondocklint6parser20split__shell__tokens(raw);
  const pairs = new _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast8KeyValueE([], 0);
  const _bind = tokens.len;
  const _bind$2 = tokens.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const tok = _bind$2[_];
      const eq = _M0FP313STW135_2d202612moondocklint6parser15find__eq__index(tok);
      if (eq >= 0) {
        const tc = _M0MPC16string6String9to__array(tok);
        const key = _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(tc, 0, eq);
        const val = _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(tc, eq + 1 | 0, tc.len);
        _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(pairs, new _M0TP313STW135_2d202612moondocklint3ast8KeyValue(key, val));
      } else {
        const _p = "";
        if (!(tok === _p)) {
          _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(pairs, new _M0TP313STW135_2d202612moondocklint3ast8KeyValue(tok, undefined));
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return pairs;
}
function _M0FP313STW135_2d202612moondocklint6parser10parse__env(raw_args) {
  const trimmed = _M0FP313STW135_2d202612moondocklint6parser8trim__ws(raw_args);
  if (trimmed === "") {
    return { _0: new _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast8KeyValueE([], 0), _1: false };
  }
  const chars = _M0MPC16string6String9to__array(trimmed);
  const n = chars.len;
  let i = 0;
  let saw_eq = false;
  while (true) {
    let _tmp;
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp = !_M0FP313STW135_2d202612moondocklint6parser6is__ws(chars.buf[_bind]);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] === 61) {
        saw_eq = true;
        break;
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!saw_eq) {
    const key = _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(chars, 0, i);
    while (true) {
      let _tmp;
      if (i < n) {
        const _bind = i;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        _tmp = _M0FP313STW135_2d202612moondocklint6parser6is__ws(chars.buf[_bind]);
      } else {
        _tmp = false;
      }
      if (_tmp) {
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const val = _M0FP313STW135_2d202612moondocklint6parser24chars__slice__to__string(chars, i, n);
    return { _0: new _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast8KeyValueE([new _M0TP313STW135_2d202612moondocklint3ast8KeyValue(key, val)], 1), _1: true };
  }
  const kvs = _M0FP313STW135_2d202612moondocklint6parser16parse__kv__pairs(trimmed);
  return { _0: kvs, _1: false };
}
function _M0FP313STW135_2d202612moondocklint6parser18parse__healthcheck(raw_args) {
  const trimmed = _M0FP313STW135_2d202612moondocklint6parser8trim__ws(raw_args);
  if (_M0MPC16string6String9to__upper(trimmed) === "NONE") {
    return _M0DTP313STW135_2d202612moondocklint3ast15HealthcheckSpec9NoneCheck__;
  }
  const _bind = _M0FP313STW135_2d202612moondocklint6parser21split__leading__flags(trimmed);
  const _flags = _bind._0;
  const _rest = _bind._1;
  const _bind$2 = _M0FP313STW135_2d202612moondocklint6parser25split__keyword__and__args(_rest);
  const _kw = _bind$2._0;
  const _cmd_rest = _bind$2._1;
  return _M0MPC16string6String9to__upper(_kw) === "CMD" ? new _M0DTP313STW135_2d202612moondocklint3ast15HealthcheckSpec3Cmd(_flags, _M0FP313STW135_2d202612moondocklint6parser20parse__command__form(_cmd_rest)) : new _M0DTP313STW135_2d202612moondocklint3ast15HealthcheckSpec3Cmd(_flags, _M0FP313STW135_2d202612moondocklint6parser20parse__command__form(_rest));
}
function _M0FP313STW135_2d202612moondocklint6parser13parse_2einner(source, source_name) {
  const lines = _M0FP313STW135_2d202612moondocklint6parser12split__lines(source);
  const n = lines.len;
  let escape_char = 92;
  const directives = new _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast9DirectiveE([], 0);
  const instructions = new _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast11InstructionE([], 0);
  const parse_warnings = new _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast10DiagnosticE([], 0);
  let in_directives = true;
  let pending_ignores = new _M0TPB5ArrayGsE([], 0);
  let i = 0;
  while (true) {
    if (i < n) {
      const line_num = i + 1 | 0;
      const _bind = i;
      if (_bind < 0 || _bind >= lines.len) {
        $panic();
      }
      const raw_line = lines.buf[_bind];
      const trimmed = _M0FP313STW135_2d202612moondocklint6parser8trim__ws(raw_line);
      if (trimmed === "") {
        pending_ignores = new _M0TPB5ArrayGsE([], 0);
        i = i + 1 | 0;
        continue;
      }
      if (_M0MPC16string6String11has__prefix(trimmed, _M0FP313STW135_2d202612moondocklint6parser13parse_2einnerN6recordS1428)) {
        if (in_directives) {
          const _bind$2 = _M0FP313STW135_2d202612moondocklint6parser16parse__directive(trimmed, line_num);
          if (_bind$2 === undefined) {
            in_directives = false;
          } else {
            const _Some = _bind$2;
            const _dir = _Some;
            _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(directives, _dir);
            if (_dir.name === "escape") {
              const vc = _M0MPC16string6String9to__array(_dir.value);
              let _tmp;
              if (vc.len === 1) {
                let _tmp$2;
                if (0 >= vc.len) {
                  $panic();
                }
                if (vc.buf[0] === 92) {
                  _tmp$2 = true;
                } else {
                  if (0 >= vc.len) {
                    $panic();
                  }
                  _tmp$2 = vc.buf[0] === 96;
                }
                _tmp = _tmp$2;
              } else {
                _tmp = false;
              }
              if (_tmp) {
                if (0 >= vc.len) {
                  $panic();
                }
                escape_char = vc.buf[0];
              }
            }
            i = i + 1 | 0;
            continue;
          }
        }
        const ignores = _M0FP313STW135_2d202612moondocklint6parser22parse__ignore__comment(trimmed);
        const _bind$2 = ignores.len;
        const _bind$3 = ignores.buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind$2) {
            const r = _bind$3[_];
            _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(pending_ignores, r);
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        i = i + 1 | 0;
        continue;
      }
      in_directives = false;
      let end_line = line_num;
      const raw_buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const logical_buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      let is_heredoc = false;
      raw_buf.val = `${raw_buf.val}${raw_line}`;
      const _bind$2 = _M0FP313STW135_2d202612moondocklint6parser24ends__with__continuation(raw_line, escape_char);
      const _cont0 = _bind$2._0;
      const _stripped0 = _bind$2._1;
      if (_cont0) {
        logical_buf.val = `${logical_buf.val}${_stripped0}`;
        i = i + 1 | 0;
        while (true) {
          if (i < n) {
            const _bind$3 = i;
            if (_bind$3 < 0 || _bind$3 >= lines.len) {
              $panic();
            }
            const next_line = lines.buf[_bind$3];
            const next_trim = _M0FP313STW135_2d202612moondocklint6parser8trim__ws(next_line);
            _M0IPB13StringBuilderPB6Logger11write__char(raw_buf, 10);
            raw_buf.val = `${raw_buf.val}${next_line}`;
            end_line = i + 1 | 0;
            if (_M0MPC16string6String11has__prefix(next_trim, _M0FP313STW135_2d202612moondocklint6parser13parse_2einnerN6recordS1429)) {
              i = i + 1 | 0;
              continue;
            }
            const _bind$4 = _M0FP313STW135_2d202612moondocklint6parser24ends__with__continuation(next_line, escape_char);
            const _cont_next = _bind$4._0;
            const _stripped_next = _bind$4._1;
            if (_cont_next) {
              _M0IPB13StringBuilderPB6Logger11write__char(logical_buf, 32);
              const _p = _M0FP313STW135_2d202612moondocklint6parser8trim__ws(_stripped_next);
              logical_buf.val = `${logical_buf.val}${_p}`;
              i = i + 1 | 0;
            } else {
              _M0IPB13StringBuilderPB6Logger11write__char(logical_buf, 32);
              const _p = _M0FP313STW135_2d202612moondocklint6parser8trim__ws(next_line);
              logical_buf.val = `${logical_buf.val}${_p}`;
              i = i + 1 | 0;
              break;
            }
            continue;
          } else {
            break;
          }
        }
      } else {
        logical_buf.val = `${logical_buf.val}${raw_line}`;
        i = i + 1 | 0;
      }
      const logical_header = logical_buf.val;
      const _bind$3 = _M0FP313STW135_2d202612moondocklint6parser25split__keyword__and__args(logical_header);
      const _raw_kw_preview = _bind$3._0;
      const kw_preview = _M0MPC16string6String9to__upper(_raw_kw_preview);
      if (kw_preview === "RUN" || kw_preview === "COPY") {
        const _bind$4 = _M0FP313STW135_2d202612moondocklint6parser26detect__heredoc__delimiter(logical_header);
        if (_bind$4 === undefined) {
        } else {
          const _Some = _bind$4;
          const _delim = _Some;
          is_heredoc = true;
          while (true) {
            if (i < n) {
              const _bind$5 = i;
              if (_bind$5 < 0 || _bind$5 >= lines.len) {
                $panic();
              }
              const hline = lines.buf[_bind$5];
              _M0IPB13StringBuilderPB6Logger11write__char(raw_buf, 10);
              raw_buf.val = `${raw_buf.val}${hline}`;
              _M0IPB13StringBuilderPB6Logger11write__char(logical_buf, 10);
              logical_buf.val = `${logical_buf.val}${hline}`;
              end_line = i + 1 | 0;
              i = i + 1 | 0;
              if (_M0FP313STW135_2d202612moondocklint6parser8trim__ws(hline) === _delim) {
                break;
              }
              continue;
            } else {
              break;
            }
          }
        }
      }
      const full_logical = logical_buf.val;
      const raw_text = raw_buf.val;
      const _bind$4 = _M0FP313STW135_2d202612moondocklint6parser25split__keyword__and__args(full_logical);
      const _raw_keyword = _bind$4._0;
      const _raw_args = _bind$4._1;
      const keyword = _M0MPC16string6String9to__upper(_raw_keyword);
      const span = _M0MP313STW135_2d202612moondocklint3ast4Span5range(line_num, end_line);
      let kind;
      switch (keyword) {
        case "FROM": {
          kind = new _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind4From(_M0FP313STW135_2d202612moondocklint6parser11parse__from(_raw_args));
          break;
        }
        case "RUN": {
          const _bind$5 = _M0FP313STW135_2d202612moondocklint6parser21split__leading__flags(_raw_args);
          const _flags = _bind$5._0;
          const _cmd_raw = _bind$5._1;
          kind = new _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind3Run(_flags, _M0FP313STW135_2d202612moondocklint6parser20parse__command__form(_cmd_raw));
          break;
        }
        case "COPY": {
          kind = new _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind4Copy(_M0FP313STW135_2d202612moondocklint6parser20parse__copy__or__add(_raw_args, is_heredoc));
          break;
        }
        case "ADD": {
          kind = new _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind3Add(_M0FP313STW135_2d202612moondocklint6parser20parse__copy__or__add(_raw_args, is_heredoc));
          break;
        }
        case "ENV": {
          const _bind$6 = _M0FP313STW135_2d202612moondocklint6parser10parse__env(_raw_args);
          const _kvs = _bind$6._0;
          const _is_legacy = _bind$6._1;
          kind = new _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind3Env(_kvs, _is_legacy);
          break;
        }
        case "ARG": {
          kind = new _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind3Arg(_M0FP313STW135_2d202612moondocklint6parser16parse__kv__pairs(_raw_args));
          break;
        }
        case "WORKDIR": {
          kind = new _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind7Workdir(_M0FP313STW135_2d202612moondocklint6parser8trim__ws(_raw_args));
          break;
        }
        case "USER": {
          kind = new _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind4User(_M0FP313STW135_2d202612moondocklint6parser8trim__ws(_raw_args));
          break;
        }
        case "EXPOSE": {
          kind = new _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind6Expose(_M0FP313STW135_2d202612moondocklint6parser20split__shell__tokens(_raw_args));
          break;
        }
        case "LABEL": {
          kind = new _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind5Label(_M0FP313STW135_2d202612moondocklint6parser16parse__kv__pairs(_raw_args));
          break;
        }
        case "CMD": {
          kind = new _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind3Cmd(_M0FP313STW135_2d202612moondocklint6parser20parse__command__form(_raw_args));
          break;
        }
        case "ENTRYPOINT": {
          kind = new _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind10Entrypoint(_M0FP313STW135_2d202612moondocklint6parser20parse__command__form(_raw_args));
          break;
        }
        case "VOLUME": {
          const _bind$7 = _M0FP313STW135_2d202612moondocklint6parser18parse__exec__array(_raw_args);
          let vols;
          if (_bind$7 === undefined) {
            vols = _M0FP313STW135_2d202612moondocklint6parser20split__shell__tokens(_raw_args);
          } else {
            const _Some = _bind$7;
            vols = _Some;
          }
          kind = new _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind6Volume(vols);
          break;
        }
        case "SHELL": {
          const _bind$8 = _M0FP313STW135_2d202612moondocklint6parser18parse__exec__array(_raw_args);
          let sh;
          if (_bind$8 === undefined) {
            sh = _M0FP313STW135_2d202612moondocklint6parser20split__shell__tokens(_raw_args);
          } else {
            const _Some = _bind$8;
            sh = _Some;
          }
          kind = new _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind5Shell(sh);
          break;
        }
        case "HEALTHCHECK": {
          kind = new _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind11Healthcheck(_M0FP313STW135_2d202612moondocklint6parser18parse__healthcheck(_raw_args));
          break;
        }
        case "STOPSIGNAL": {
          kind = new _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind10StopSignal(_M0FP313STW135_2d202612moondocklint6parser8trim__ws(_raw_args));
          break;
        }
        case "ONBUILD": {
          kind = new _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind7Onbuild(_M0FP313STW135_2d202612moondocklint6parser8trim__ws(_raw_args));
          break;
        }
        case "MAINTAINER": {
          kind = new _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind10Maintainer(_M0FP313STW135_2d202612moondocklint6parser8trim__ws(_raw_args));
          break;
        }
        default: {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "Unknown Dockerfile instruction `";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _raw_keyword);
          const _p$2 = "`.";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(parse_warnings, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL000", 0, 3, span, _string_builder.val, "Check instruction spelling; valid instructions include FROM, RUN, COPY, ENV, WORKDIR, USER, CMD, ENTRYPOINT.", false));
          kind = new _M0DTP313STW135_2d202612moondocklint3ast15InstructionKind7Unknown(_raw_keyword, _raw_args);
        }
      }
      const ignored_rules = pending_ignores;
      pending_ignores = new _M0TPB5ArrayGsE([], 0);
      _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(instructions, new _M0TP313STW135_2d202612moondocklint3ast11Instruction(keyword, _raw_keyword, _raw_args, raw_text, kind, span, ignored_rules));
      continue;
    } else {
      break;
    }
  }
  return new _M0TP313STW135_2d202612moondocklint3ast10Dockerfile(source_name, escape_char, directives, instructions, lines, parse_warnings);
}
function _M0FP313STW135_2d202612moondocklint5rules30is__scratch__or__nonroot__base(spec) {
  const img_lower = _M0MPC16string6String9to__lower(spec.image);
  if (img_lower === "scratch") {
    return true;
  }
  const _bind = spec.tag;
  if (_bind === undefined) {
    return false;
  } else {
    const _Some = _bind;
    const _t = _Some;
    return _M0MPC16string6String8contains(_M0MPC16string6String9to__lower(_t), _M0FP313STW135_2d202612moondocklint5rules30is__scratch__or__nonroot__baseN6recordS1502);
  }
}
function _M0FP313STW135_2d202612moondocklint5rules14is__root__user(user_str) {
  const trimmed = _M0MPC16string6String9to__lower(_M0FP313STW135_2d202612moondocklint6parser8trim__ws(user_str));
  if (trimmed === "" || (trimmed === "root" || trimmed === "0")) {
    return true;
  }
  return _M0MPC16string6String11has__prefix(trimmed, _M0FP313STW135_2d202612moondocklint5rules14is__root__userN6recordS1508) || _M0MPC16string6String11has__prefix(trimmed, _M0FP313STW135_2d202612moondocklint5rules14is__root__userN6recordS1509);
}
function _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__key(key) {
  const u = _M0MPC16string6String9to__upper(key);
  if (_M0MPC16string6String11has__suffix(u, _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1512) || (_M0MPC16string6String11has__suffix(u, _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1513) || (_M0MPC16string6String11has__suffix(u, _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1514) || (_M0MPC16string6String11has__suffix(u, _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1515) || (_M0MPC16string6String11has__suffix(u, _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1516) || _M0MPC16string6String11has__prefix(u, _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1517)))))) {
    return false;
  }
  return _M0MPC16string6String8contains(u, _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1518) || (_M0MPC16string6String8contains(u, _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1519) || (_M0MPC16string6String8contains(u, _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1520) || (_M0MPC16string6String8contains(u, _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1521) || (_M0MPC16string6String8contains(u, _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1522) || (_M0MPC16string6String8contains(u, _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1523) || (_M0MPC16string6String8contains(u, _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1524) || (_M0MPC16string6String8contains(u, _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1525) || (_M0MPC16string6String8contains(u, _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1526) || (_M0MPC16string6String8contains(u, _M0FP313STW135_2d202612moondocklint5rules18is__sensitive__keyN6recordS1527) || (u === "TOKEN" || (u === "GH_TOKEN" || (u === "NPM_TOKEN" || u === "OPENAI_API_KEY"))))))))))));
}
function _M0FP313STW135_2d202612moondocklint5rules28is__hardcoded__secret__value(val) {
  const t = _M0FP313STW135_2d202612moondocklint6parser8trim__ws(val);
  if (t === "" || (t === "\"\"" || t === "''")) {
    return false;
  }
  if (_M0MPC16string6String11has__prefix(t, _M0FP313STW135_2d202612moondocklint5rules28is__hardcoded__secret__valueN6recordS1530)) {
    return false;
  }
  const l = _M0MPC16string6String9to__lower(t);
  if (l === "changeme" || (l === "placeholder" || (l === "none" || (l === "null" || (l === "false" || l === "true"))))) {
    return false;
  }
  return true;
}
function _M0FP313STW135_2d202612moondocklint5rules17is__archive__path(src) {
  const l = _M0MPC16string6String9to__lower(src);
  return _M0MPC16string6String11has__suffix(l, _M0FP313STW135_2d202612moondocklint5rules17is__archive__pathN6recordS1534) || (_M0MPC16string6String11has__suffix(l, _M0FP313STW135_2d202612moondocklint5rules17is__archive__pathN6recordS1535) || (_M0MPC16string6String11has__suffix(l, _M0FP313STW135_2d202612moondocklint5rules17is__archive__pathN6recordS1536) || (_M0MPC16string6String11has__suffix(l, _M0FP313STW135_2d202612moondocklint5rules17is__archive__pathN6recordS1537) || (_M0MPC16string6String11has__suffix(l, _M0FP313STW135_2d202612moondocklint5rules17is__archive__pathN6recordS1538) || (_M0MPC16string6String11has__suffix(l, _M0FP313STW135_2d202612moondocklint5rules17is__archive__pathN6recordS1539) || (_M0MPC16string6String11has__suffix(l, _M0FP313STW135_2d202612moondocklint5rules17is__archive__pathN6recordS1540) || _M0MPC16string6String11has__suffix(l, _M0FP313STW135_2d202612moondocklint5rules17is__archive__pathN6recordS1541)))))));
}
function _M0FP313STW135_2d202612moondocklint5rules15is__remote__url(src) {
  const l = _M0MPC16string6String9to__lower(src);
  return _M0MPC16string6String11has__prefix(l, _M0FP313STW135_2d202612moondocklint5rules15is__remote__urlN6recordS1544) || (_M0MPC16string6String11has__prefix(l, _M0FP313STW135_2d202612moondocklint5rules15is__remote__urlN6recordS1545) || _M0MPC16string6String11has__prefix(l, _M0FP313STW135_2d202612moondocklint5rules15is__remote__urlN6recordS1546));
}
function _M0FP313STW135_2d202612moondocklint5rules17has__single__pipe(cmd) {
  const chars = _M0MPC16string6String9to__array(cmd);
  const n = chars.len;
  let quote = -1;
  let i = 0;
  while (true) {
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const c = chars.buf[_bind];
      const _bind$2 = quote;
      if (_bind$2 === -1) {
        if (c === 34 || c === 39) {
          quote = c;
          i = i + 1 | 0;
        } else {
          if (c === 124) {
            let prev_pipe;
            if (i > 0) {
              const _bind$3 = i - 1 | 0;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              prev_pipe = chars.buf[_bind$3] === 124;
            } else {
              prev_pipe = false;
            }
            let next_pipe;
            if ((i + 1 | 0) < n) {
              const _bind$3 = i + 1 | 0;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              next_pipe = chars.buf[_bind$3] === 124;
            } else {
              next_pipe = false;
            }
            if (!prev_pipe && !next_pipe) {
              return true;
            }
            i = i + 1 | 0;
          } else {
            i = i + 1 | 0;
          }
        }
      } else {
        const _Some = _bind$2;
        const _q = _Some;
        if (c === 92 && (_q === 34 && (i + 1 | 0) < n)) {
          i = i + 2 | 0;
        } else {
          if (c === _q) {
            quote = -1;
            i = i + 1 | 0;
          } else {
            i = i + 1 | 0;
          }
        }
      }
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP313STW135_2d202612moondocklint5rules23split__by__single__pipe(seg) {
  const chars = _M0MPC16string6String9to__array(seg);
  const n = chars.len;
  const parts = new _M0TPB5ArrayGsE([], 0);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let quote = -1;
  let i = 0;
  while (true) {
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const c = chars.buf[_bind];
      const _bind$2 = quote;
      if (_bind$2 === -1) {
        if (c === 34 || c === 39) {
          quote = c;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
          i = i + 1 | 0;
        } else {
          let _tmp;
          if (c === 124) {
            let _tmp$2;
            let _tmp$3;
            if (i > 0) {
              const _bind$3 = i - 1 | 0;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              _tmp$3 = chars.buf[_bind$3] === 124;
            } else {
              _tmp$3 = false;
            }
            if (!_tmp$3) {
              let _tmp$4;
              if ((i + 1 | 0) < n) {
                const _bind$3 = i + 1 | 0;
                if (_bind$3 < 0 || _bind$3 >= chars.len) {
                  $panic();
                }
                _tmp$4 = chars.buf[_bind$3] === 124;
              } else {
                _tmp$4 = false;
              }
              _tmp$2 = !_tmp$4;
            } else {
              _tmp$2 = false;
            }
            _tmp = _tmp$2;
          } else {
            _tmp = false;
          }
          if (_tmp) {
            _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(parts, _M0FP313STW135_2d202612moondocklint6parser8trim__ws(buf.val));
            buf.val = "";
            i = i + 1 | 0;
          } else {
            _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
            i = i + 1 | 0;
          }
        }
      } else {
        const _Some = _bind$2;
        const _q = _Some;
        _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
        if (c === _q) {
          quote = -1;
        }
        i = i + 1 | 0;
      }
      continue;
    } else {
      break;
    }
  }
  const last = _M0FP313STW135_2d202612moondocklint6parser8trim__ws(buf.val);
  const _p = "";
  if (!(last === _p)) {
    _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(parts, last);
  }
  return parts;
}
function _M0FP313STW135_2d202612moondocklint5rules22split__shell__segments(cmd) {
  const chars = _M0MPC16string6String9to__array(cmd);
  const n = chars.len;
  const segments = new _M0TPB5ArrayGsE([], 0);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let quote = -1;
  let i = 0;
  while (true) {
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const c = chars.buf[_bind];
      const _bind$2 = quote;
      if (_bind$2 === -1) {
        if (c === 34 || c === 39) {
          quote = c;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
          i = i + 1 | 0;
        } else {
          if (c === 10 || c === 59) {
            const seg = _M0FP313STW135_2d202612moondocklint6parser8trim__ws(buf.val);
            const _p = "";
            if (!(seg === _p)) {
              _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(segments, seg);
            }
            buf.val = "";
            i = i + 1 | 0;
          } else {
            let _tmp;
            if ((i + 1 | 0) < n) {
              let _tmp$2;
              let _tmp$3;
              if (c === 38) {
                const _bind$3 = i + 1 | 0;
                if (_bind$3 < 0 || _bind$3 >= chars.len) {
                  $panic();
                }
                _tmp$3 = chars.buf[_bind$3] === 38;
              } else {
                _tmp$3 = false;
              }
              if (_tmp$3) {
                _tmp$2 = true;
              } else {
                let _tmp$4;
                if (c === 124) {
                  const _bind$3 = i + 1 | 0;
                  if (_bind$3 < 0 || _bind$3 >= chars.len) {
                    $panic();
                  }
                  _tmp$4 = chars.buf[_bind$3] === 124;
                } else {
                  _tmp$4 = false;
                }
                _tmp$2 = _tmp$4;
              }
              _tmp = _tmp$2;
            } else {
              _tmp = false;
            }
            if (_tmp) {
              const seg = _M0FP313STW135_2d202612moondocklint6parser8trim__ws(buf.val);
              const _p = "";
              if (!(seg === _p)) {
                _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(segments, seg);
              }
              buf.val = "";
              i = i + 2 | 0;
            } else {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
              i = i + 1 | 0;
            }
          }
        }
      } else {
        const _Some = _bind$2;
        const _q = _Some;
        _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
        if (c === 92 && (_q === 34 && (i + 1 | 0) < n)) {
          const _bind$3 = i + 1 | 0;
          if (_bind$3 < 0 || _bind$3 >= chars.len) {
            $panic();
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, chars.buf[_bind$3]);
          i = i + 2 | 0;
        } else {
          if (c === _q) {
            quote = -1;
            i = i + 1 | 0;
          } else {
            i = i + 1 | 0;
          }
        }
      }
      continue;
    } else {
      break;
    }
  }
  const last = _M0FP313STW135_2d202612moondocklint6parser8trim__ws(buf.val);
  const _p = "";
  if (!(last === _p)) {
    _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(segments, last);
  }
  return segments;
}
function _M0FP313STW135_2d202612moondocklint5rules20has__pipe__to__shell(cmd) {
  const segments = _M0FP313STW135_2d202612moondocklint5rules22split__shell__segments(cmd);
  const _bind = segments.len;
  const _bind$2 = segments.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const seg = _bind$2[_];
      _L: {
        if (!_M0FP313STW135_2d202612moondocklint5rules17has__single__pipe(seg)) {
          break _L;
        }
        const lower = _M0MPC16string6String9to__lower(seg);
        const has_fetcher = _M0MPC16string6String8contains(lower, _M0FP313STW135_2d202612moondocklint5rules20has__pipe__to__shellN6recordS1599) || (_M0MPC16string6String8contains(lower, _M0FP313STW135_2d202612moondocklint5rules20has__pipe__to__shellN6recordS1600) || (_M0MPC16string6String11has__prefix(lower, _M0FP313STW135_2d202612moondocklint5rules20has__pipe__to__shellN6recordS1601) || _M0MPC16string6String11has__prefix(lower, _M0FP313STW135_2d202612moondocklint5rules20has__pipe__to__shellN6recordS1602)));
        if (!has_fetcher) {
          break _L;
        }
        const pipe_parts = _M0FP313STW135_2d202612moondocklint5rules23split__by__single__pipe(seg);
        if (pipe_parts.len >= 2) {
          let _tmp$2 = 1;
          while (true) {
            const i = _tmp$2;
            if (i < pipe_parts.len) {
              if (i < 0 || i >= pipe_parts.len) {
                $panic();
              }
              const rhs_tokens = _M0FP313STW135_2d202612moondocklint6parser20split__shell__tokens(pipe_parts.buf[i]);
              if (rhs_tokens.len > 0) {
                if (0 >= rhs_tokens.len) {
                  $panic();
                }
                const first = _M0MPC16string6String9to__lower(rhs_tokens.buf[0]);
                let second;
                if (rhs_tokens.len > 1) {
                  if (1 >= rhs_tokens.len) {
                    $panic();
                  }
                  second = _M0MPC16string6String9to__lower(rhs_tokens.buf[1]);
                } else {
                  second = "";
                }
                if (first === "sh" || (first === "bash" || (first === "zsh" || (first === "ash" || (first === "/bin/sh" || (first === "/bin/bash" || first === "sudo" && (second === "sh" || (second === "bash" || second === "zsh")))))))) {
                  return true;
                }
              }
              _tmp$2 = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP313STW135_2d202612moondocklint5rules27has__world__writable__chmod(cmd) {
  const segments = _M0FP313STW135_2d202612moondocklint5rules22split__shell__segments(cmd);
  const _bind = segments.len;
  const _bind$2 = segments.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const seg = _bind$2[_];
      const tokens = _M0FP313STW135_2d202612moondocklint6parser20split__shell__tokens(seg);
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < tokens.len) {
          if (i < 0 || i >= tokens.len) {
            $panic();
          }
          if (tokens.buf[i] === "chmod") {
            let _tmp$3 = i + 1 | 0;
            while (true) {
              const j = _tmp$3;
              if (j < tokens.len) {
                _L: {
                  if (j < 0 || j >= tokens.len) {
                    $panic();
                  }
                  const tok = tokens.buf[j];
                  if (_M0MPC16string6String11has__prefix(tok, _M0FP313STW135_2d202612moondocklint5rules27has__world__writable__chmodN6recordS1619)) {
                    break _L;
                  }
                  if (tok === "777" || (tok === "0777" || (tok === "666" || (tok === "0666" || (_M0MPC16string6String8contains(tok, _M0FP313STW135_2d202612moondocklint5rules27has__world__writable__chmodN6recordS1620) || (_M0MPC16string6String8contains(tok, _M0FP313STW135_2d202612moondocklint5rules27has__world__writable__chmodN6recordS1621) || _M0MPC16string6String8contains(tok, _M0FP313STW135_2d202612moondocklint5rules27has__world__writable__chmodN6recordS1622))))))) {
                    return true;
                  }
                  break;
                }
                _tmp$3 = j + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP313STW135_2d202612moondocklint5rules18parse__int__strict(s) {
  const chars = _M0MPC16string6String9to__array(s);
  if (chars.len === 0) {
    return undefined;
  }
  let val = 0;
  const _bind = chars.len;
  const _bind$2 = chars.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const c = _bind$2[_];
      if (c >= 48 && c <= 57) {
        val = (Math.imul(val, 10) | 0) + (c - 48 | 0) | 0;
      } else {
        return undefined;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return val;
}
function _M0FP313STW135_2d202612moondocklint5rules11split__char(s, sep) {
  const out = new _M0TPB5ArrayGsE([], 0);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === sep) {
        _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, buf.val);
        buf.val = "";
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, buf.val);
  return out;
}
function _M0FP313STW135_2d202612moondocklint5rules20check__expose__token(tok) {
  if (_M0MPC16string6String11has__prefix(tok, _M0FP313STW135_2d202612moondocklint5rules20check__expose__tokenN6recordS1657)) {
    return _M0FP313STW135_2d202612moondocklint5rules20check__expose__tokenN5tupleS1658;
  }
  const parts = _M0FP313STW135_2d202612moondocklint5rules11split__char(tok, 47);
  if (0 >= parts.len) {
    $panic();
  }
  const port_part = parts.buf[0];
  if (parts.len > 2) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "Invalid EXPOSE syntax `";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, tok);
    const _p$2 = "`.";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    return { _0: false, _1: _string_builder.val };
  }
  if (parts.len === 2) {
    if (1 >= parts.len) {
      $panic();
    }
    const proto = _M0MPC16string6String9to__lower(parts.buf[1]);
    let _tmp;
    const _p = "tcp";
    if (!(proto === _p)) {
      const _p$2 = "udp";
      _tmp = !(proto === _p$2);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = "Invalid protocol `";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      if (1 >= parts.len) {
        $panic();
      }
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, parts.buf[1]);
      const _p$3 = "` in EXPOSE `";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, tok);
      const _p$4 = "` (expected `tcp` or `udp`).";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      return { _0: false, _1: _string_builder.val };
    }
  }
  const range_parts = _M0FP313STW135_2d202612moondocklint5rules11split__char(port_part, 45);
  const _bind = range_parts.len;
  const _bind$2 = range_parts.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const rp = _bind$2[_];
      const _bind$3 = _M0FP313STW135_2d202612moondocklint5rules18parse__int__strict(rp);
      if (_bind$3 === undefined) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "Invalid port number `";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, tok);
        const _p$2 = "` in EXPOSE instruction.";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return { _0: false, _1: _string_builder.val };
      } else {
        const _Some = _bind$3;
        const _p = _Some;
        if (_p < 1 || _p > 65535) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$2 = "Port `";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, _p);
          const _p$3 = "` in EXPOSE `";
          _string_builder.val = `${_string_builder.val}${_p$3}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, tok);
          const _p$4 = "` is outside the valid 1-65535 range.";
          _string_builder.val = `${_string_builder.val}${_p$4}`;
          return { _0: false, _1: _string_builder.val };
        }
        if (_p === 22 || (_p === 23 || _p === 3389)) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$2 = "Exposing administrative port `";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, _p);
          const _p$3 = "` (`";
          _string_builder.val = `${_string_builder.val}${_p$3}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, tok);
          const _p$4 = "`) increases container attack surface.";
          _string_builder.val = `${_string_builder.val}${_p$4}`;
          return { _0: false, _1: _string_builder.val };
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP313STW135_2d202612moondocklint5rules20check__expose__tokenN5tupleS1659;
}
function _M0FP313STW135_2d202612moondocklint5rules13command__text(form) {
  if (form.$tag === 1) {
    const _Shell = form;
    return _Shell._0;
  } else {
    const _Exec = form;
    const _arr = _Exec._0;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _arr.len) {
        if (i > 0) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
        }
        if (i < 0 || i >= _arr.len) {
          $panic();
        }
        const _p = _arr.buf[i];
        buf.val = `${buf.val}${_p}`;
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  }
}
function _M0FP313STW135_2d202612moondocklint5rules14contains__word(s, word) {
  const tokens = _M0FP313STW135_2d202612moondocklint6parser20split__shell__tokens(s);
  const _bind = tokens.len;
  const _bind$2 = tokens.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const tok = _bind$2[_];
      if (tok === word) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP313STW135_2d202612moondocklint5rules19normalize__rule__id(id) {
  const u = _M0MPC16string6String9to__upper(id);
  switch (u) {
    case "DL3002": {
      return "MDL001";
    }
    case "DL3020": {
      return "MDL003";
    }
    case "DL3004": {
      return "MDL005";
    }
    case "DL3007": {
      return "MDL008";
    }
    case "DL3006": {
      return "MDL008";
    }
    case "DL3011": {
      return "MDL009";
    }
    case "DL3009": {
      return "MDL013";
    }
    case "DL3015": {
      return "MDL012";
    }
    case "DL3019": {
      return "MDL014";
    }
    case "DL3042": {
      return "MDL015";
    }
    case "DL3059": {
      return "MDL017";
    }
    case "DL3032": {
      return "MDL018";
    }
    case "DL3024": {
      return "MDL020";
    }
    case "DL3022": {
      return "MDL021";
    }
    case "DL3003": {
      return "MDL022";
    }
    case "DL3000": {
      return "MDL023";
    }
    case "DL4003": {
      return "MDL024";
    }
    case "DL4004": {
      return "MDL025";
    }
    case "DL3025": {
      return "MDL026";
    }
    case "DL4006": {
      return "MDL027";
    }
    case "DL4000": {
      return "MDL028";
    }
    case "DL3021": {
      return "MDL030";
    }
    case "DL3008": {
      return "MDL032";
    }
    case "DL3018": {
      return "MDL032";
    }
    case "DL3013": {
      return "MDL032";
    }
    default: {
      return u;
    }
  }
}
function _M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, rule_id) {
  const target = _M0MPC16string6String9to__upper(rule_id);
  const _bind = inst.ignored_rules;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const raw = _bind$3[_];
      if (raw === "ALL" || _M0FP313STW135_2d202612moondocklint5rules19normalize__rule__id(raw) === target) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP313STW135_2d202612moondocklint5rules20run__security__rules(df, graph, out) {
  const _bind = [];
  const stage_aliases = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind, 0, 0), undefined);
  const _bind$2 = graph.stages;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const st = _bind$4[_];
      const _bind$5 = st.alias_name;
      if (_bind$5 === undefined) {
      } else {
        const _Some = _bind$5;
        const _a = _Some;
        _M0MPB3Map3setGsiE(stage_aliases, _M0MPC16string6String9to__lower(_a), st.index);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let stage_idx = -1;
  const _bind$5 = df.instructions;
  const _bind$6 = _bind$5.len;
  const _bind$7 = _bind$5.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$6) {
      const inst = _bind$7[_];
      const _bind$8 = inst.kind;
      switch (_bind$8.$tag) {
        case 0: {
          const _From = _bind$8;
          const _spec = _From._0;
          stage_idx = stage_idx + 1 | 0;
          if (!_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL008")) {
            const img_lower = _M0MPC16string6String9to__lower(_spec.image);
            const _bind$9 = _M0MPB3Map3getGsiE(stage_aliases, img_lower);
            let is_local_stage;
            if (_bind$9 === undefined) {
              is_local_stage = false;
            } else {
              const _Some = _bind$9;
              const _prev = _Some;
              is_local_stage = _prev < stage_idx;
            }
            const is_var = _M0MPC16string6String11has__prefix(_spec.image, _M0FP313STW135_2d202612moondocklint5rules20run__security__rulesN6recordS1704);
            let _tmp$3;
            const _p = "scratch";
            if (!(img_lower === _p)) {
              _tmp$3 = !is_local_stage && !is_var;
            } else {
              _tmp$3 = false;
            }
            if (_tmp$3) {
              const _bind$10 = _spec.tag;
              const _bind$11 = _spec.digest;
              if (_bind$10 === undefined) {
                if (_bind$11 === undefined) {
                  const _tmp$4 = inst.span;
                  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  const _p$2 = "Base image `";
                  _string_builder.val = `${_string_builder.val}${_p$2}`;
                  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _spec.image);
                  const _p$3 = "` has no version tag or `@sha256` digest.";
                  _string_builder.val = `${_string_builder.val}${_p$3}`;
                  const _tmp$5 = _string_builder.val;
                  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  const _p$4 = "Pin an explicit version tag or digest, e.g., `FROM ";
                  _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
                  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _spec.image);
                  const _p$5 = ":<version>`.";
                  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
                  _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL008", 1, 0, _tmp$4, _tmp$5, _string_builder$2.val, false));
                }
              } else {
                const _Some = _bind$10;
                const _t = _Some;
                if (_bind$11 === undefined) {
                  if (_M0MPC16string6String9to__lower(_t) === "latest") {
                    const _tmp$4 = inst.span;
                    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                    const _p$2 = "Base image `";
                    _string_builder.val = `${_string_builder.val}${_p$2}`;
                    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _spec.image);
                    const _p$3 = ":latest` uses the mutable `:latest` tag.";
                    _string_builder.val = `${_string_builder.val}${_p$3}`;
                    _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL008", 1, 0, _tmp$4, _string_builder.val, "Pin an explicit release tag or immutable `@sha256:...` digest for reproducible builds.", false));
                  }
                }
              }
            }
          }
          break;
        }
        case 4: {
          const _Env = _bind$8;
          const _kvs = _Env._0;
          if (!_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL002")) {
            const _bind$9 = _kvs.len;
            const _bind$10 = _kvs.buf;
            let _tmp$3 = 0;
            while (true) {
              const _$2 = _tmp$3;
              if (_$2 < _bind$9) {
                const kv = _bind$10[_$2];
                const _bind$11 = kv.value;
                if (_bind$11 === undefined) {
                } else {
                  const _Some = _bind$11;
                  const _v = _Some;
                  if (_M0FP313STW135_2d202612moondocklint5rules18is__sensitive__key(kv.key) && _M0FP313STW135_2d202612moondocklint5rules28is__hardcoded__secret__value(_v)) {
                    const _tmp$4 = inst.span;
                    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                    const _p = "Possible hardcoded secret in `ENV ";
                    _string_builder.val = `${_string_builder.val}${_p}`;
                    _M0MPB13StringBuilder13write__objectGsE(_string_builder, kv.key);
                    const _p$2 = "` — persisted permanently in image layers.";
                    _string_builder.val = `${_string_builder.val}${_p$2}`;
                    _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL002", 0, 0, _tmp$4, _string_builder.val, "Inject secrets at runtime via container orchestration or use `RUN --mount=type=secret` during build.", false));
                  }
                }
                _tmp$3 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          }
          break;
        }
        case 5: {
          const _Arg = _bind$8;
          const _kvs$2 = _Arg._0;
          if (!_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL002")) {
            const _bind$9 = _kvs$2.len;
            const _bind$10 = _kvs$2.buf;
            let _tmp$3 = 0;
            while (true) {
              const _$2 = _tmp$3;
              if (_$2 < _bind$9) {
                const kv = _bind$10[_$2];
                const _bind$11 = kv.value;
                if (_bind$11 === undefined) {
                } else {
                  const _Some = _bind$11;
                  const _v = _Some;
                  if (_M0FP313STW135_2d202612moondocklint5rules18is__sensitive__key(kv.key) && _M0FP313STW135_2d202612moondocklint5rules28is__hardcoded__secret__value(_v)) {
                    const _tmp$4 = inst.span;
                    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                    const _p = "Possible hardcoded secret default in `ARG ";
                    _string_builder.val = `${_string_builder.val}${_p}`;
                    _M0MPB13StringBuilder13write__objectGsE(_string_builder, kv.key);
                    const _p$2 = "` — visible in `docker history`.";
                    _string_builder.val = `${_string_builder.val}${_p$2}`;
                    _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL002", 0, 0, _tmp$4, _string_builder.val, "Do not hardcode credentials in ARG defaults; use BuildKit `--mount=type=secret`.", false));
                  }
                }
                _tmp$3 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          }
          break;
        }
        case 3: {
          const _Add = _bind$8;
          const _spec$2 = _Add._0;
          if (!_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL003")) {
            let has_url = false;
            const _p = _spec$2.sources;
            let all_local_archives = !(_p.len === 0);
            const _bind$9 = _spec$2.sources;
            const _bind$10 = _bind$9.len;
            const _bind$11 = _bind$9.buf;
            let _tmp$3 = 0;
            while (true) {
              const _$2 = _tmp$3;
              if (_$2 < _bind$10) {
                const src = _bind$11[_$2];
                if (_M0FP313STW135_2d202612moondocklint5rules15is__remote__url(src)) {
                  has_url = true;
                  all_local_archives = false;
                } else {
                  if (!_M0FP313STW135_2d202612moondocklint5rules17is__archive__path(src)) {
                    all_local_archives = false;
                  }
                }
                _tmp$3 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            if (has_url) {
              _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL003", 1, 0, inst.span, "Using `ADD` with a remote URL skips checksum verification and prevents layer caching control.", "Download remote files via `RUN curl -fsSL ... && sha256sum -c` instead of `ADD`.", false));
            } else {
              if (!all_local_archives) {
                _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL003", 1, 0, inst.span, "Use `COPY` instead of `ADD` for copying local files and directories.", "Replace `ADD` with `COPY` unless automatic local tar extraction is intentionally required.", true));
              }
            }
          }
          break;
        }
        case 1: {
          const _Run = _bind$8;
          const _form = _Run._1;
          const cmd = _M0FP313STW135_2d202612moondocklint5rules13command__text(_form);
          if (!_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL004") && _M0FP313STW135_2d202612moondocklint5rules20has__pipe__to__shell(cmd)) {
            _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL004", 0, 0, inst.span, "Piping `curl`/`wget` directly into a shell (`| sh` / `| bash`) executes unverified remote code.", "Download the script, verify its SHA-256 checksum, then execute it explicitly.", false));
          }
          if (!_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL005") && _M0FP313STW135_2d202612moondocklint5rules14contains__word(cmd, "sudo")) {
            _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL005", 0, 0, inst.span, "Avoid using `sudo` inside Dockerfiles; it can behave unpredictably without a TTY.", "Use `USER root` temporarily before privileged setup, then switch back to a non-root `USER`.", false));
          }
          if (!_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL006") && _M0FP313STW135_2d202612moondocklint5rules27has__world__writable__chmod(cmd)) {
            _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL006", 0, 0, inst.span, "World-writable permission detected (`chmod 777` / `a+w` / `o+w`).", "Use least-privilege permissions (e.g., `chmod 755` or `644`) and `COPY --chown`.", false));
          }
          break;
        }
        case 8: {
          const _Expose = _bind$8;
          const _ports = _Expose._0;
          if (!_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL009")) {
            const _bind$9 = _ports.len;
            const _bind$10 = _ports.buf;
            let _tmp$3 = 0;
            while (true) {
              const _$2 = _tmp$3;
              if (_$2 < _bind$9) {
                const p = _bind$10[_$2];
                const _bind$11 = _M0FP313STW135_2d202612moondocklint5rules20check__expose__token(p);
                const _ok = _bind$11._0;
                const _msg = _bind$11._1;
                if (!_ok) {
                  _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL009", 1, 0, inst.span, _msg, "Expose only required application ports (1-65535) and avoid SSH/Telnet/RDP inside containers.", false));
                }
                _tmp$3 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          }
          break;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p = graph.stages;
  if (!(_p.len === 0)) {
    const _bind$8 = graph.stages;
    const _bind$9 = graph.stages.len - 1 | 0;
    if (_bind$9 < 0 || _bind$9 >= _bind$8.len) {
      $panic();
    }
    const final_stage = _bind$8.buf[_bind$9];
    let final_from_inst = undefined;
    let seen_from = 0;
    const _bind$10 = df.instructions;
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$11) {
        const inst = _bind$12[_];
        const _bind$13 = inst.kind;
        if (_bind$13.$tag === 0) {
          if (seen_from === final_stage.index) {
            final_from_inst = inst;
          }
          seen_from = seen_from + 1 | 0;
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$13 = final_from_inst;
    let from_ignores_mdl001;
    if (_bind$13 === undefined) {
      from_ignores_mdl001 = false;
    } else {
      const _Some = _bind$13;
      const _fi = _Some;
      from_ignores_mdl001 = _M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(_fi, "MDL001");
    }
    const _bind$14 = final_from_inst;
    let from_ignores_mdl007;
    if (_bind$14 === undefined) {
      from_ignores_mdl007 = false;
    } else {
      const _Some = _bind$14;
      const _fi = _Some;
      from_ignores_mdl007 = _M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(_fi, "MDL007");
    }
    let last_user = undefined;
    let has_healthcheck = false;
    const _bind$15 = final_stage.instructions;
    const _bind$16 = _bind$15.len;
    const _bind$17 = _bind$15.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$16) {
        const inst = _bind$17[_];
        const _bind$18 = inst.kind;
        switch (_bind$18.$tag) {
          case 7: {
            const _User = _bind$18;
            const _u = _User._0;
            last_user = { _0: _u, _1: inst };
            break;
          }
          case 14: {
            has_healthcheck = true;
            break;
          }
        }
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (!_M0FP313STW135_2d202612moondocklint5rules30is__scratch__or__nonroot__base(final_stage.from_spec)) {
      const _bind$18 = last_user;
      if (_bind$18 === undefined) {
        if (!from_ignores_mdl001) {
          _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL001", 1, 0, final_stage.span, "Final stage has no `USER` instruction and will run as `root` by default.", "Create and switch to a non-root user before the end of the final stage (e.g., `USER appuser` or `USER 10001`).", false));
        }
      } else {
        const _Some = _bind$18;
        const _x = _Some;
        const _u = _x._0;
        const _u_inst = _x._1;
        if (_M0FP313STW135_2d202612moondocklint5rules14is__root__user(_u) && (!from_ignores_mdl001 && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(_u_inst, "MDL001"))) {
          const _tmp$5 = _u_inst.span;
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$2 = "Final stage ends with `USER ";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _u);
          const _p$3 = "`, running the container as `root`.";
          _string_builder.val = `${_string_builder.val}${_p$3}`;
          _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL001", 1, 0, _tmp$5, _string_builder.val, "Switch back to a dedicated non-root user before `CMD`/`ENTRYPOINT`.", false));
        }
      }
      const is_distroless = _M0MPC16string6String8contains(_M0MPC16string6String9to__lower(final_stage.from_spec.image), _M0FP313STW135_2d202612moondocklint5rules20run__security__rulesN6recordS1705);
      if (!has_healthcheck && (!from_ignores_mdl007 && !is_distroless)) {
        _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL007", 2, 0, final_stage.span, "Final stage does not define a `HEALTHCHECK` instruction.", "Add a `HEALTHCHECK` (e.g., `HEALTHCHECK --interval=30s --timeout=3s CMD curl -f http://localhost:8080/health || exit 1`) or `HEALTHCHECK NONE` if managed externally.", false));
        return;
      } else {
        return;
      }
    } else {
      return;
    }
  } else {
    return;
  }
}
function _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__tool(cmd) {
  const l = _M0MPC16string6String9to__lower(cmd);
  if (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1826) || _M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1827)) {
    return _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6constrS1828;
  }
  if (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1829)) {
    return _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6constrS1830;
  }
  if (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1831) || (l === "yarn" || _M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1832))) {
    return _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6constrS1833;
  }
  if (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1834) || _M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1835)) {
    return _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6constrS1836;
  }
  if (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1837) || _M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1838)) {
    return _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6constrS1839;
  }
  if (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1840)) {
    return _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6constrS1841;
  }
  if (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1842) || _M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1843)) {
    return _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6constrS1844;
  }
  if (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1845)) {
    return _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6constrS1846;
  }
  if (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6recordS1847)) {
    return _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__toolN6constrS1848;
  }
  return undefined;
}
function _M0FP313STW135_2d202612moondocklint5rules33has__apk__add__without__no__cache(cmd) {
  const segments = _M0FP313STW135_2d202612moondocklint5rules22split__shell__segments(cmd);
  const _bind = segments.len;
  const _bind$2 = segments.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const seg = _bind$2[_];
      const tokens = _M0FP313STW135_2d202612moondocklint6parser20split__shell__tokens(seg);
      let saw_apk = false;
      let saw_add = false;
      let saw_no_cache = false;
      const _bind$3 = tokens.len;
      const _bind$4 = tokens.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$3) {
          const tok = _bind$4[_$2];
          if (tok === "apk") {
            saw_apk = true;
          } else {
            if (saw_apk && tok === "add") {
              saw_add = true;
            } else {
              if (saw_apk && tok === "--no-cache") {
                saw_no_cache = true;
              }
            }
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (saw_apk && (saw_add && !saw_no_cache)) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP313STW135_2d202612moondocklint5rules17has__apt__install(cmd) {
  const segments = _M0FP313STW135_2d202612moondocklint5rules22split__shell__segments(cmd);
  const _bind = segments.len;
  const _bind$2 = segments.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const seg = _bind$2[_];
      const tokens = _M0FP313STW135_2d202612moondocklint6parser20split__shell__tokens(seg);
      let saw_apt = false;
      const _bind$3 = tokens.len;
      const _bind$4 = tokens.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$3) {
          const tok = _bind$4[_$2];
          if (tok === "apt-get" || tok === "apt") {
            saw_apt = true;
          } else {
            if (saw_apt && tok === "install") {
              return true;
            }
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP313STW135_2d202612moondocklint5rules16has__apt__update(cmd) {
  const segments = _M0FP313STW135_2d202612moondocklint5rules22split__shell__segments(cmd);
  const _bind = segments.len;
  const _bind$2 = segments.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const seg = _bind$2[_];
      const tokens = _M0FP313STW135_2d202612moondocklint6parser20split__shell__tokens(seg);
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if ((i + 1 | 0) < tokens.len) {
          let _tmp$3;
          let _tmp$4;
          if (i < 0 || i >= tokens.len) {
            $panic();
          }
          if (tokens.buf[i] === "apt-get") {
            _tmp$4 = true;
          } else {
            if (i < 0 || i >= tokens.len) {
              $panic();
            }
            _tmp$4 = tokens.buf[i] === "apt";
          }
          if (_tmp$4) {
            const _bind$3 = i + 1 | 0;
            if (_bind$3 < 0 || _bind$3 >= tokens.len) {
              $panic();
            }
            _tmp$3 = tokens.buf[_bind$3] === "update";
          } else {
            _tmp$3 = false;
          }
          if (_tmp$3) {
            return true;
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP313STW135_2d202612moondocklint5rules17has__cache__mount(flags) {
  const _bind = flags.len;
  const _bind$2 = flags.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const f = _bind$2[_];
      if (_M0MPC16string6String8contains(_M0MPC16string6String9to__lower(f), _M0FP313STW135_2d202612moondocklint5rules17has__cache__mountN6recordS1892)) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP313STW135_2d202612moondocklint5rules24has__local__npm__install(cmd) {
  const segments = _M0FP313STW135_2d202612moondocklint5rules22split__shell__segments(cmd);
  const _bind = segments.len;
  const _bind$2 = segments.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const seg = _bind$2[_];
      const tokens = _M0FP313STW135_2d202612moondocklint6parser20split__shell__tokens(seg);
      let _tmp$2;
      if (tokens.len >= 2) {
        let _tmp$3;
        if (0 >= tokens.len) {
          $panic();
        }
        if (tokens.buf[0] === "npm") {
          let _tmp$4;
          if (1 >= tokens.len) {
            $panic();
          }
          if (tokens.buf[1] === "install") {
            _tmp$4 = true;
          } else {
            if (1 >= tokens.len) {
              $panic();
            }
            _tmp$4 = tokens.buf[1] === "i";
          }
          _tmp$3 = _tmp$4;
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        let is_global = false;
        const _bind$3 = tokens.len;
        const _bind$4 = tokens.buf;
        let _tmp$3 = 0;
        while (true) {
          const _$2 = _tmp$3;
          if (_$2 < _bind$3) {
            const t = _bind$4[_$2];
            if (t === "-g" || t === "--global") {
              is_global = true;
            }
            _tmp$3 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (!is_global) {
          return true;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP313STW135_2d202612moondocklint5rules37has__pip__install__without__no__cache(cmd) {
  const segments = _M0FP313STW135_2d202612moondocklint5rules22split__shell__segments(cmd);
  const _bind = segments.len;
  const _bind$2 = segments.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const seg = _bind$2[_];
      const tokens = _M0FP313STW135_2d202612moondocklint6parser20split__shell__tokens(seg);
      let is_pip_install = false;
      let has_no_cache = false;
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < tokens.len) {
          if (i < 0 || i >= tokens.len) {
            $panic();
          }
          const t = tokens.buf[i];
          let _tmp$3;
          if (t === "pip" || t === "pip3") {
            let _tmp$4;
            if ((i + 1 | 0) < tokens.len) {
              const _bind$3 = i + 1 | 0;
              if (_bind$3 < 0 || _bind$3 >= tokens.len) {
                $panic();
              }
              _tmp$4 = tokens.buf[_bind$3] === "install";
            } else {
              _tmp$4 = false;
            }
            _tmp$3 = _tmp$4;
          } else {
            _tmp$3 = false;
          }
          if (_tmp$3) {
            is_pip_install = true;
          } else {
            let _tmp$4;
            if (t === "-m") {
              let _tmp$5;
              if ((i + 2 | 0) < tokens.len) {
                let _tmp$6;
                const _bind$3 = i + 1 | 0;
                if (_bind$3 < 0 || _bind$3 >= tokens.len) {
                  $panic();
                }
                if (tokens.buf[_bind$3] === "pip") {
                  const _bind$4 = i + 2 | 0;
                  if (_bind$4 < 0 || _bind$4 >= tokens.len) {
                    $panic();
                  }
                  _tmp$6 = tokens.buf[_bind$4] === "install";
                } else {
                  _tmp$6 = false;
                }
                _tmp$5 = _tmp$6;
              } else {
                _tmp$5 = false;
              }
              _tmp$4 = _tmp$5;
            } else {
              _tmp$4 = false;
            }
            if (_tmp$4) {
              is_pip_install = true;
            } else {
              if (t === "--no-cache-dir") {
                has_no_cache = true;
              }
            }
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (is_pip_install && !has_no_cache) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP313STW135_2d202612moondocklint5rules29has__yum__dnf__without__clean(cmd) {
  const l = _M0MPC16string6String9to__lower(cmd);
  const has_install = _M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules29has__yum__dnf__without__cleanN6recordS1929) || (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules29has__yum__dnf__without__cleanN6recordS1930) || (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules29has__yum__dnf__without__cleanN6recordS1931) || _M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules29has__yum__dnf__without__cleanN6recordS1932)));
  if (!has_install) {
    return false;
  }
  return !(_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules29has__yum__dnf__without__cleanN6recordS1933) || (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules29has__yum__dnf__without__cleanN6recordS1934) || (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules29has__yum__dnf__without__cleanN6recordS1935) || _M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules29has__yum__dnf__without__cleanN6recordS1936))));
}
function _M0FP313STW135_2d202612moondocklint5rules24is__broad__context__copy(spec) {
  _L: {
    _L$2: {
      const _bind = spec.from_stage;
      if (_bind === undefined) {
        if (spec.is_heredoc) {
          break _L$2;
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    return false;
  }
  const _bind = spec.sources;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const src = _bind$3[_];
      const t = _M0FP313STW135_2d202612moondocklint6parser8trim__ws(src);
      if (t === "." || (t === "./" || (t === "*" || t === "./*"))) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copy(spec) {
  const _bind = spec.sources;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const src = _bind$3[_];
      const l = _M0MPC16string6String9to__lower(src);
      if (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1950) || (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1951) || (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1952) || (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1953) || (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1954) || (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1955) || (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1956) || (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1957) || (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1958) || (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1959) || (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1960) || (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1961) || (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1962) || (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1963) || (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1964) || (_M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1965) || _M0MPC16string6String8contains(l, _M0FP313STW135_2d202612moondocklint5rules18is__manifest__copyN6recordS1966))))))))))))))))) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP313STW135_2d202612moondocklint5rules17run__cache__rules(graph, out) {
  const _bind = graph.stages;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const st = _bind$3[_];
      let saw_manifest_copy = false;
      let broad_copy_line = undefined;
      let prev_was_run = false;
      let pip_no_cache_env = false;
      const _bind$4 = st.instructions;
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$5) {
          const inst = _bind$6[_$2];
          const _bind$7 = inst.kind;
          switch (_bind$7.$tag) {
            case 4: {
              const _Env = _bind$7;
              const _kvs = _Env._0;
              prev_was_run = false;
              const _bind$8 = _kvs.len;
              const _bind$9 = _kvs.buf;
              let _tmp$3 = 0;
              while (true) {
                const _$3 = _tmp$3;
                if (_$3 < _bind$8) {
                  const kv = _bind$9[_$3];
                  if (_M0MPC16string6String9to__upper(kv.key) === "PIP_NO_CACHE_DIR") {
                    const _bind$10 = kv.value;
                    if (_bind$10 === undefined) {
                    } else {
                      const _Some = _bind$10;
                      const _v = _Some;
                      if (_v === "1" || (_M0MPC16string6String9to__lower(_v) === "true" || _M0MPC16string6String9to__lower(_v) === "on")) {
                        pip_no_cache_env = true;
                      }
                    }
                  }
                  _tmp$3 = _$3 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              break;
            }
            case 2: {
              const _Copy = _bind$7;
              const _spec = _Copy._0;
              prev_was_run = false;
              if (_M0FP313STW135_2d202612moondocklint5rules18is__manifest__copy(_spec)) {
                saw_manifest_copy = true;
              }
              if (_M0FP313STW135_2d202612moondocklint5rules24is__broad__context__copy(_spec) && !saw_manifest_copy) {
                broad_copy_line = inst.span.start_line;
              }
              break;
            }
            case 1: {
              const _Run = _bind$7;
              const _flags = _Run._0;
              const _form = _Run._1;
              const cmd = _M0FP313STW135_2d202612moondocklint5rules13command__text(_form);
              const uses_cache_mount = _M0FP313STW135_2d202612moondocklint5rules17has__cache__mount(_flags);
              const _bind$10 = broad_copy_line;
              const _bind$11 = _M0FP313STW135_2d202612moondocklint5rules26detect__dep__install__tool(cmd);
              if (_bind$10 === undefined) {
              } else {
                const _Some = _bind$10;
                const _copy_ln = _Some;
                if (_bind$11 === undefined) {
                } else {
                  const _Some$2 = _bind$11;
                  const _tool = _Some$2;
                  if (!_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL010")) {
                    const _tmp$4 = inst.span;
                    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                    const _p = "Layer cache busting: broad `COPY . .` (line ";
                    _string_builder.val = `${_string_builder.val}${_p}`;
                    _M0MPB13StringBuilder13write__objectGiE(_string_builder, _copy_ln);
                    const _p$2 = ") precedes `";
                    _string_builder.val = `${_string_builder.val}${_p$2}`;
                    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _tool);
                    const _p$3 = "` dependency install.";
                    _string_builder.val = `${_string_builder.val}${_p$3}`;
                    _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL010", 1, 1, _tmp$4, _string_builder.val, "Copy only dependency manifests (e.g., `package.json`/lockfile or `requirements.txt`) first, run install, then `COPY . .` so dependencies stay cached.", false));
                  }
                  broad_copy_line = undefined;
                }
              }
              const apt_upd = _M0FP313STW135_2d202612moondocklint5rules16has__apt__update(cmd);
              const apt_inst = _M0FP313STW135_2d202612moondocklint5rules17has__apt__install(cmd);
              if (apt_upd && (!apt_inst && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL011"))) {
                _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL011", 1, 1, inst.span, "`apt-get update` is executed in its own `RUN` layer without `apt-get install`.", "Chain `apt-get update && apt-get install -y --no-install-recommends ...` in the same `RUN` instruction to avoid stale package index cache.", false));
              }
              if (apt_inst && (!_M0MPC16string6String8contains(cmd, _M0FP313STW135_2d202612moondocklint5rules17run__cache__rulesN6recordS1975) && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL012"))) {
                _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL012", 2, 1, inst.span, "`apt-get install` without `--no-install-recommends` pulls unnecessary extra packages.", "Add `--no-install-recommends` to `apt-get install` to reduce image size.", true));
              }
              if (apt_inst && (!uses_cache_mount && (!_M0MPC16string6String8contains(cmd, _M0FP313STW135_2d202612moondocklint5rules17run__cache__rulesN6recordS1976) && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL013")))) {
                _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL013", 1, 1, inst.span, "`apt-get install` does not remove `/var/lib/apt/lists/*` in the same layer.", "Append `&& rm -rf /var/lib/apt/lists/*` at the end of the `RUN` instruction (or use a BuildKit cache mount).", false));
              }
              if (!uses_cache_mount && (_M0FP313STW135_2d202612moondocklint5rules33has__apk__add__without__no__cache(cmd) && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL014"))) {
                _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL014", 1, 1, inst.span, "`apk add` used without `--no-cache`, leaving package index cache in the image layer.", "Use `apk add --no-cache <packages>` to keep Alpine layers minimal.", true));
              }
              if (!uses_cache_mount && (!pip_no_cache_env && (_M0FP313STW135_2d202612moondocklint5rules37has__pip__install__without__no__cache(cmd) && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL015")))) {
                _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL015", 1, 1, inst.span, "`pip install` used without `--no-cache-dir`, bloating the image with cached wheels.", "Pass `--no-cache-dir` to `pip install`, set `ENV PIP_NO_CACHE_DIR=1`, or use `--mount=type=cache,target=/root/.cache/pip`.", true));
              }
              if (_M0FP313STW135_2d202612moondocklint5rules24has__local__npm__install(cmd) && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL016")) {
                _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL016", 2, 1, inst.span, "`npm install` can drift from `package-lock.json` and is slower than `npm ci` in CI/Docker builds.", "Prefer `npm ci` (e.g., `npm ci --omit=dev` for production) for reproducible builds.", false));
              }
              if (prev_was_run && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL017")) {
                _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL017", 2, 1, inst.span, "Consecutive `RUN` instructions create extra layers.", "Combine related consecutive `RUN` commands using `&&` to reduce layer count.", false));
              }
              if (!uses_cache_mount && (_M0FP313STW135_2d202612moondocklint5rules29has__yum__dnf__without__clean(cmd) && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL018"))) {
                _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL018", 1, 1, inst.span, "`yum`/`dnf install` without cleaning RPM metadata cache.", "Append `&& yum clean all` (or `dnf clean all`) in the same `RUN` layer.", false));
              }
              prev_was_run = true;
              break;
            }
            default: {
              prev_was_run = false;
            }
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP313STW135_2d202612moondocklint5rules25enables__pipefail__inline(cmd) {
  return _M0MPC16string6String8contains(cmd, _M0FP313STW135_2d202612moondocklint5rules25enables__pipefail__inlineN6recordS2022) || (_M0MPC16string6String8contains(cmd, _M0FP313STW135_2d202612moondocklint5rules25enables__pipefail__inlineN6recordS2023) || (_M0MPC16string6String8contains(cmd, _M0FP313STW135_2d202612moondocklint5rules25enables__pipefail__inlineN6recordS2024) || _M0MPC16string6String8contains(cmd, _M0FP313STW135_2d202612moondocklint5rules25enables__pipefail__inlineN6recordS2025)));
}
function _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packages(cmd) {
  const unpinned = new _M0TPB5ArrayGsE([], 0);
  const segments = _M0FP313STW135_2d202612moondocklint5rules22split__shell__segments(cmd);
  const _bind = segments.len;
  const _bind$2 = segments.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const seg = _bind$2[_];
      _L: {
        const tokens = _M0FP313STW135_2d202612moondocklint6parser20split__shell__tokens(seg);
        const n = tokens.len;
        if (n < 3) {
          break _L;
        }
        let mode = "";
        let start_idx = -1;
        let _tmp$2 = 0;
        while (true) {
          const i = _tmp$2;
          if ((i + 1 | 0) < n) {
            let _tmp$3;
            let _tmp$4;
            if (i < 0 || i >= tokens.len) {
              $panic();
            }
            if (tokens.buf[i] === "apt-get") {
              _tmp$4 = true;
            } else {
              if (i < 0 || i >= tokens.len) {
                $panic();
              }
              _tmp$4 = tokens.buf[i] === "apt";
            }
            if (_tmp$4) {
              const _bind$3 = i + 1 | 0;
              if (_bind$3 < 0 || _bind$3 >= tokens.len) {
                $panic();
              }
              _tmp$3 = tokens.buf[_bind$3] === "install";
            } else {
              _tmp$3 = false;
            }
            if (_tmp$3) {
              mode = "apt";
              start_idx = i + 2 | 0;
              break;
            }
            let _tmp$5;
            if (i < 0 || i >= tokens.len) {
              $panic();
            }
            if (tokens.buf[i] === "apk") {
              const _bind$3 = i + 1 | 0;
              if (_bind$3 < 0 || _bind$3 >= tokens.len) {
                $panic();
              }
              _tmp$5 = tokens.buf[_bind$3] === "add";
            } else {
              _tmp$5 = false;
            }
            if (_tmp$5) {
              mode = "apk";
              start_idx = i + 2 | 0;
              break;
            }
            let _tmp$6;
            let _tmp$7;
            if (i < 0 || i >= tokens.len) {
              $panic();
            }
            if (tokens.buf[i] === "pip") {
              _tmp$7 = true;
            } else {
              if (i < 0 || i >= tokens.len) {
                $panic();
              }
              _tmp$7 = tokens.buf[i] === "pip3";
            }
            if (_tmp$7) {
              const _bind$3 = i + 1 | 0;
              if (_bind$3 < 0 || _bind$3 >= tokens.len) {
                $panic();
              }
              _tmp$6 = tokens.buf[_bind$3] === "install";
            } else {
              _tmp$6 = false;
            }
            if (_tmp$6) {
              mode = "pip";
              start_idx = i + 2 | 0;
              break;
            }
            _tmp$2 = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (start_idx < 0) {
          break _L;
        }
        let skip_next = false;
        let _tmp$3 = start_idx;
        while (true) {
          const j = _tmp$3;
          if (j < n) {
            _L$2: {
              if (j < 0 || j >= tokens.len) {
                $panic();
              }
              const tok = tokens.buf[j];
              if (skip_next) {
                skip_next = false;
                break _L$2;
              }
              if (tok === "-r" || (tok === "--requirement" || (tok === "-c" || (tok === "--constraint" || (tok === "-t" || (tok === "--target-release" || tok === "--virtual")))))) {
                skip_next = true;
                break _L$2;
              }
              if (_M0MPC16string6String11has__prefix(tok, _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2027) || (tok === "." || (_M0MPC16string6String11has__prefix(tok, _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2028) || (_M0MPC16string6String11has__prefix(tok, _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2029) || (_M0MPC16string6String11has__prefix(tok, _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2030) || (_M0MPC16string6String8contains(tok, _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2031) || _M0MPC16string6String8contains(tok, _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2032))))))) {
                break _L$2;
              }
              const _bind$3 = mode;
              let is_pinned;
              switch (_bind$3) {
                case "apt": {
                  is_pinned = _M0MPC16string6String8contains(tok, _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2033);
                  break;
                }
                case "apk": {
                  is_pinned = _M0MPC16string6String8contains(tok, _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2034) || (_M0MPC16string6String8contains(tok, _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2035) || _M0MPC16string6String8contains(tok, _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2036));
                  break;
                }
                case "pip": {
                  is_pinned = _M0MPC16string6String8contains(tok, _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2037) || (_M0MPC16string6String8contains(tok, _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2038) || (_M0MPC16string6String8contains(tok, _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2039) || (_M0MPC16string6String8contains(tok, _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2040) || _M0MPC16string6String8contains(tok, _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packagesN6recordS2041))));
                  break;
                }
                default: {
                  is_pinned = true;
                }
              }
              if (!is_pinned) {
                _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(unpinned, tok);
              }
              break _L$2;
            }
            _tmp$3 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return unpinned;
}
function _M0FP313STW135_2d202612moondocklint5rules16has__cd__command(cmd) {
  const segments = _M0FP313STW135_2d202612moondocklint5rules22split__shell__segments(cmd);
  const _bind = segments.len;
  const _bind$2 = segments.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const seg = _bind$2[_];
      const tokens = _M0FP313STW135_2d202612moondocklint6parser20split__shell__tokens(seg);
      let _tmp$2;
      if (tokens.len >= 2) {
        if (0 >= tokens.len) {
          $panic();
        }
        _tmp$2 = tokens.buf[0] === "cd";
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP313STW135_2d202612moondocklint5rules21is__absolute__workdir(path) {
  const t = _M0FP313STW135_2d202612moondocklint6parser8trim__ws(path);
  if (t === "") {
    return false;
  }
  if (_M0MPC16string6String11has__prefix(t, _M0FP313STW135_2d202612moondocklint5rules21is__absolute__workdirN6recordS2075) || (_M0MPC16string6String11has__prefix(t, _M0FP313STW135_2d202612moondocklint5rules21is__absolute__workdirN6recordS2076) || _M0MPC16string6String11has__prefix(t, _M0FP313STW135_2d202612moondocklint5rules21is__absolute__workdirN6recordS2077))) {
    return true;
  }
  const chars = _M0MPC16string6String9to__array(t);
  if (chars.len >= 3) {
    let _tmp;
    let _tmp$2;
    let _tmp$3;
    if (0 >= chars.len) {
      $panic();
    }
    if (chars.buf[0] >= 65) {
      if (0 >= chars.len) {
        $panic();
      }
      _tmp$3 = chars.buf[0] <= 90;
    } else {
      _tmp$3 = false;
    }
    if (_tmp$3) {
      _tmp$2 = true;
    } else {
      let _tmp$4;
      if (0 >= chars.len) {
        $panic();
      }
      if (chars.buf[0] >= 97) {
        if (0 >= chars.len) {
          $panic();
        }
        _tmp$4 = chars.buf[0] <= 122;
      } else {
        _tmp$4 = false;
      }
      _tmp$2 = _tmp$4;
    }
    if (_tmp$2) {
      let _tmp$4;
      if (1 >= chars.len) {
        $panic();
      }
      if (chars.buf[1] === 58) {
        let _tmp$5;
        if (2 >= chars.len) {
          $panic();
        }
        if (chars.buf[2] === 92) {
          _tmp$5 = true;
        } else {
          if (2 >= chars.len) {
            $panic();
          }
          _tmp$5 = chars.buf[2] === 47;
        }
        _tmp$4 = _tmp$5;
      } else {
        _tmp$4 = false;
      }
      _tmp = _tmp$4;
    } else {
      _tmp = false;
    }
    return _tmp;
  } else {
    return false;
  }
}
function _M0FP313STW135_2d202612moondocklint5rules13join__strings(items, sep) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < items.len) {
      if (i > 0) {
        buf.val = `${buf.val}${sep}`;
      }
      if (i < 0 || i >= items.len) {
        $panic();
      }
      const _p = items.buf[i];
      buf.val = `${buf.val}${_p}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP313STW135_2d202612moondocklint5rules35run__reliability__and__style__rules(df, graph, strict_pinning, out) {
  let _tmp;
  const _p = graph.stages;
  if (_p.len === 0) {
    const _p$2 = df.instructions;
    _tmp = !(_p$2.len === 0);
  } else {
    _tmp = false;
  }
  if (_tmp) {
    const _bind = df.instructions;
    if (0 >= _bind.len) {
      $panic();
    }
    _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL000", 0, 3, _bind.buf[0].span, "Dockerfile has no `FROM` instruction.", "Start the Dockerfile with a `FROM <image>:<tag>` instruction.", false));
  }
  const from_insts = new _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast11InstructionE([], 0);
  const _bind = df.instructions;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$2) {
      const inst = _bind$3[_];
      const _bind$4 = inst.kind;
      if (_bind$4.$tag === 0) {
        _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(from_insts, inst);
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = graph.unused_stages;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$5) {
      const u_idx = _bind$6[_];
      const _bind$7 = graph.stages;
      if (u_idx < 0 || u_idx >= _bind$7.len) {
        $panic();
      }
      const st = _bind$7.buf[u_idx];
      let ignored;
      if (u_idx < from_insts.len) {
        if (u_idx < 0 || u_idx >= from_insts.len) {
          $panic();
        }
        ignored = _M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(from_insts.buf[u_idx], "MDL019");
      } else {
        ignored = false;
      }
      if (!ignored) {
        const _bind$8 = st.alias_name;
        let label;
        if (_bind$8 === undefined) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$2 = "stage ";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, u_idx);
          label = _string_builder.val;
        } else {
          const _Some = _bind$8;
          const _a = _Some;
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$2 = "`";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _a);
          const _p$3 = "` (stage ";
          _string_builder.val = `${_string_builder.val}${_p$3}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, u_idx);
          const _p$4 = ")";
          _string_builder.val = `${_string_builder.val}${_p$4}`;
          label = _string_builder.val;
        }
        const _tmp$4 = st.span;
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "Build stage ";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, label);
        const _p$3 = " is never referenced by the final stage.";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL019", 1, 2, _tmp$4, _string_builder.val, "Remove this unused stage or copy its artifacts into a downstream stage with `COPY --from`.", false));
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$7 = graph.duplicate_aliases;
  const _bind$8 = _bind$7.len;
  const _bind$9 = _bind$7.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$8) {
      const dup = _bind$9[_];
      const _alias_name = dup._0;
      const _first_line = dup._1;
      const _dup_line = dup._2;
      const _tmp$5 = _M0MP313STW135_2d202612moondocklint3ast4Span6single(_dup_line);
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = "Duplicate stage alias `";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _alias_name);
      const _p$3 = "` (previously defined at line ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, _first_line);
      const _p$4 = ").";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL020", 0, 2, _tmp$5, _string_builder.val, "Rename this stage alias so every `FROM ... AS <alias>` name is unique.", false));
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$10 = graph.invalid_from_refs;
  const _bind$11 = _bind$10.len;
  const _bind$12 = _bind$10.buf;
  let _tmp$5 = 0;
  while (true) {
    const _ = _tmp$5;
    if (_ < _bind$11) {
      const inv = _bind$12[_];
      const _consumer_idx = inv._0;
      const _ref_name = inv._1;
      const _line = inv._2;
      const _tmp$6 = _M0MP313STW135_2d202612moondocklint3ast4Span6single(_line);
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = "Invalid or forward stage reference `--from=";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _ref_name);
      const _p$3 = "` in stage ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, _consumer_idx);
      const _p$4 = ".";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      const _tmp$7 = _string_builder.val;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$5 = "Reference an earlier stage alias/index defined before stage ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _consumer_idx);
      const _p$6 = ", or specify a tagged external image.";
      _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
      _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL021", 0, 2, _tmp$6, _tmp$7, _string_builder$2.val, false));
      _tmp$5 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$13 = df.instructions;
  const _bind$14 = _bind$13.len;
  const _bind$15 = _bind$13.buf;
  let _tmp$6 = 0;
  while (true) {
    const _ = _tmp$6;
    if (_ < _bind$14) {
      const inst = _bind$15[_];
      let _tmp$7;
      const _p$2 = inst.raw_keyword;
      const _p$3 = inst.keyword;
      if (!(_p$2 === _p$3)) {
        _tmp$7 = !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL031");
      } else {
        _tmp$7 = false;
      }
      if (_tmp$7) {
        const _tmp$8 = inst.span;
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$4 = "Instruction `";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, inst.raw_keyword);
        const _p$5 = "` should be uppercase (`";
        _string_builder.val = `${_string_builder.val}${_p$5}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, inst.keyword);
        const _p$6 = "`).";
        _string_builder.val = `${_string_builder.val}${_p$6}`;
        const _tmp$9 = _string_builder.val;
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$7 = "Replace `";
        _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, inst.raw_keyword);
        const _p$8 = "` with `";
        _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, inst.keyword);
        const _p$9 = "` for consistent Dockerfile style.";
        _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
        _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL031", 3, 4, _tmp$8, _tmp$9, _string_builder$2.val, true));
      }
      const _bind$16 = inst.kind;
      switch (_bind$16.$tag) {
        case 17: {
          const _Maintainer = _bind$16;
          const _author = _Maintainer._0;
          if (!_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL028")) {
            const _tmp$8 = inst.span;
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$4 = "Replace with `LABEL org.opencontainers.image.authors=\"";
            _string_builder.val = `${_string_builder.val}${_p$4}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, _author);
            const _p$5 = "\"`.";
            _string_builder.val = `${_string_builder.val}${_p$5}`;
            _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL028", 1, 4, _tmp$8, "`MAINTAINER` is deprecated since Docker 1.13.", _string_builder.val, true));
          }
          break;
        }
        case 4: {
          const _Env = _bind$16;
          const _kvs = _Env._0;
          const _is_legacy = _Env._1;
          if (_is_legacy && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL029")) {
            let example;
            if (_kvs.len > 0) {
              if (0 >= _kvs.len) {
                $panic();
              }
              const _bind$17 = _kvs.buf[0].value;
              if (_bind$17 === undefined) {
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p$4 = "ENV ";
                _string_builder.val = `${_string_builder.val}${_p$4}`;
                if (0 >= _kvs.len) {
                  $panic();
                }
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, _kvs.buf[0].key);
                const _p$5 = "=";
                _string_builder.val = `${_string_builder.val}${_p$5}`;
                example = _string_builder.val;
              } else {
                const _Some = _bind$17;
                const _v = _Some;
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p$4 = "ENV ";
                _string_builder.val = `${_string_builder.val}${_p$4}`;
                if (0 >= _kvs.len) {
                  $panic();
                }
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, _kvs.buf[0].key);
                const _p$5 = "=\"";
                _string_builder.val = `${_string_builder.val}${_p$5}`;
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, _v);
                const _p$6 = "\"";
                _string_builder.val = `${_string_builder.val}${_p$6}`;
                example = _string_builder.val;
              }
            } else {
              example = "ENV KEY=VALUE";
            }
            const _tmp$8 = inst.span;
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$4 = "Use modern `key=value` syntax: `";
            _string_builder.val = `${_string_builder.val}${_p$4}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, example);
            const _p$5 = "`.";
            _string_builder.val = `${_string_builder.val}${_p$5}`;
            _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL029", 3, 4, _tmp$8, "Legacy `ENV key value` syntax is discouraged.", _string_builder.val, true));
          }
          break;
        }
        case 2: {
          const _Copy = _bind$16;
          const _spec = _Copy._0;
          let _tmp$8;
          if (!_spec.is_heredoc) {
            let _tmp$9;
            if (_spec.sources.len > 1) {
              let _tmp$10;
              const _p$4 = _spec.dest;
              const _p$5 = "";
              if (!(_p$4 === _p$5)) {
                _tmp$10 = !_M0MPC16string6String11has__suffix(_spec.dest, _M0FP313STW135_2d202612moondocklint5rules35run__reliability__and__style__rulesN6recordS2086) && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL030");
              } else {
                _tmp$10 = false;
              }
              _tmp$9 = _tmp$10;
            } else {
              _tmp$9 = false;
            }
            _tmp$8 = _tmp$9;
          } else {
            _tmp$8 = false;
          }
          if (_tmp$8) {
            const _tmp$9 = inst.span;
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$4 = "`COPY` with ";
            _string_builder.val = `${_string_builder.val}${_p$4}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, _spec.sources.len);
            const _p$5 = " sources must end destination `";
            _string_builder.val = `${_string_builder.val}${_p$5}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, _spec.dest);
            const _p$6 = "` with `/`.";
            _string_builder.val = `${_string_builder.val}${_p$6}`;
            const _tmp$10 = _string_builder.val;
            const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$7 = "Change destination to `";
            _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _spec.dest);
            const _p$8 = "/` so Docker treats it unambiguously as a directory.";
            _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
            _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL030", 0, 3, _tmp$9, _tmp$10, _string_builder$2.val, true));
          }
          break;
        }
      }
      _tmp$6 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$16 = graph.stages;
  const _bind$17 = _bind$16.len;
  const _bind$18 = _bind$16.buf;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$17) {
      const st = _bind$18[_];
      let cmd_count = 0;
      let entrypoint_count = 0;
      let shell_has_pipefail = false;
      const _bind$19 = st.instructions;
      const _bind$20 = _bind$19.len;
      const _bind$21 = _bind$19.buf;
      let _tmp$8 = 0;
      while (true) {
        const _$2 = _tmp$8;
        if (_$2 < _bind$20) {
          const inst = _bind$21[_$2];
          const _bind$22 = inst.kind;
          switch (_bind$22.$tag) {
            case 13: {
              const _Shell = _bind$22;
              const _args = _Shell._0;
              let has_pf = false;
              const _bind$23 = _args.len;
              const _bind$24 = _args.buf;
              let _tmp$9 = 0;
              while (true) {
                const _$3 = _tmp$9;
                if (_$3 < _bind$23) {
                  const a = _bind$24[_$3];
                  if (a === "pipefail") {
                    has_pf = true;
                  }
                  _tmp$9 = _$3 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              shell_has_pipefail = has_pf;
              break;
            }
            case 6: {
              const _Workdir = _bind$22;
              const _path = _Workdir._0;
              if (!_M0FP313STW135_2d202612moondocklint5rules21is__absolute__workdir(_path) && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL023")) {
                const _tmp$10 = inst.span;
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p$2 = "`WORKDIR ";
                _string_builder.val = `${_string_builder.val}${_p$2}`;
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, _path);
                const _p$3 = "` uses a relative path.";
                _string_builder.val = `${_string_builder.val}${_p$3}`;
                _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL023", 1, 3, _tmp$10, _string_builder.val, "Use an absolute path (e.g., `WORKDIR /app`) to prevent cascading path bugs.", false));
              }
              break;
            }
            case 10: {
              const _Cmd = _bind$22;
              const _form = _Cmd._0;
              cmd_count = cmd_count + 1 | 0;
              if (cmd_count > 1 && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL024")) {
                const _tmp$10 = inst.span;
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p$2 = "Multiple `CMD` instructions in stage ";
                _string_builder.val = `${_string_builder.val}${_p$2}`;
                _M0MPB13StringBuilder13write__objectGiE(_string_builder, st.index);
                const _p$3 = "; earlier `CMD` will be ignored.";
                _string_builder.val = `${_string_builder.val}${_p$3}`;
                _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL024", 1, 3, _tmp$10, _string_builder.val, "Keep only one `CMD` instruction per build stage.", false));
              }
              if (_form.$tag === 1) {
                if (!_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL026")) {
                  _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL026", 1, 3, inst.span, "`CMD` uses shell form, which wraps the process in `/bin/sh -c` and breaks SIGTERM forwarding.", "Use JSON exec form, e.g., `CMD [\"node\", \"server.js\"]`.", true));
                }
              }
              break;
            }
            case 11: {
              const _Entrypoint = _bind$22;
              const _form$2 = _Entrypoint._0;
              entrypoint_count = entrypoint_count + 1 | 0;
              if (entrypoint_count > 1 && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL025")) {
                const _tmp$10 = inst.span;
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p$2 = "Multiple `ENTRYPOINT` instructions in stage ";
                _string_builder.val = `${_string_builder.val}${_p$2}`;
                _M0MPB13StringBuilder13write__objectGiE(_string_builder, st.index);
                const _p$3 = "; earlier `ENTRYPOINT` will be ignored.";
                _string_builder.val = `${_string_builder.val}${_p$3}`;
                _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL025", 1, 3, _tmp$10, _string_builder.val, "Keep only one `ENTRYPOINT` instruction per build stage.", false));
              }
              if (_form$2.$tag === 1) {
                if (!_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL026")) {
                  _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL026", 1, 3, inst.span, "`ENTRYPOINT` uses shell form, which prevents PID 1 signal handling and ignores `CMD` arguments.", "Use JSON exec form, e.g., `ENTRYPOINT [\"/app/server\"]`.", true));
                }
              }
              break;
            }
            case 1: {
              const _Run = _bind$22;
              const _form$3 = _Run._1;
              const cmd = _M0FP313STW135_2d202612moondocklint5rules13command__text(_form$3);
              if (_M0FP313STW135_2d202612moondocklint5rules16has__cd__command(cmd) && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL022")) {
                _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL022", 1, 3, inst.span, "Avoid `cd` inside `RUN`; directory changes do not persist across layers.", "Use `WORKDIR /path` instead of `RUN cd /path && ...`.", false));
              }
              if (_M0FP313STW135_2d202612moondocklint5rules17has__single__pipe(cmd) && (!shell_has_pipefail && (!_M0FP313STW135_2d202612moondocklint5rules25enables__pipefail__inline(cmd) && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL027")))) {
                _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL027", 1, 3, inst.span, "Pipe `|` in `RUN` without `pipefail` masks upstream command failures.", "Add `SHELL [\"/bin/bash\", \"-o\", \"pipefail\", \"-c\"]` or prefix the command with `set -o pipefail;`.", false));
              }
              if (!_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL032")) {
                const unpinned = _M0FP313STW135_2d202612moondocklint5rules24find__unpinned__packages(cmd);
                if (!(unpinned.len === 0)) {
                  const sev = strict_pinning ? 1 : 3;
                  let preview;
                  if (unpinned.len <= 3) {
                    preview = _M0FP313STW135_2d202612moondocklint5rules13join__strings(unpinned, ", ");
                  } else {
                    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                    if (0 >= unpinned.len) {
                      $panic();
                    }
                    _M0MPB13StringBuilder13write__objectGsE(_string_builder, unpinned.buf[0]);
                    const _p$2 = ", ";
                    _string_builder.val = `${_string_builder.val}${_p$2}`;
                    if (1 >= unpinned.len) {
                      $panic();
                    }
                    _M0MPB13StringBuilder13write__objectGsE(_string_builder, unpinned.buf[1]);
                    const _p$3 = ", ";
                    _string_builder.val = `${_string_builder.val}${_p$3}`;
                    if (2 >= unpinned.len) {
                      $panic();
                    }
                    _M0MPB13StringBuilder13write__objectGsE(_string_builder, unpinned.buf[2]);
                    const _p$4 = " (+";
                    _string_builder.val = `${_string_builder.val}${_p$4}`;
                    _M0MPB13StringBuilder13write__objectGiE(_string_builder, unpinned.len - 3 | 0);
                    const _p$5 = " more)";
                    _string_builder.val = `${_string_builder.val}${_p$5}`;
                    preview = _string_builder.val;
                  }
                  const _tmp$10 = inst.span;
                  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  const _p$2 = "Unpinned package version(s): ";
                  _string_builder.val = `${_string_builder.val}${_p$2}`;
                  _M0MPB13StringBuilder13write__objectGsE(_string_builder, preview);
                  const _p$3 = ".";
                  _string_builder.val = `${_string_builder.val}${_p$3}`;
                  _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out, new _M0TP313STW135_2d202612moondocklint3ast10Diagnostic("MDL032", sev, 3, _tmp$10, _string_builder.val, "Pin explicit versions (`pkg=version` or `pkg==version`) for deterministic builds.", false));
                }
              }
              break;
            }
          }
          _tmp$8 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP313STW135_2d202612moondocklint5rules8diag__gt(a, b) {
  if (a.span.start_line !== b.span.start_line) {
    return a.span.start_line > b.span.start_line;
  }
  if (_M0MP313STW135_2d202612moondocklint3ast8Severity4rank(a.severity) !== _M0MP313STW135_2d202612moondocklint3ast8Severity4rank(b.severity)) {
    return _M0MP313STW135_2d202612moondocklint3ast8Severity4rank(a.severity) < _M0MP313STW135_2d202612moondocklint3ast8Severity4rank(b.severity);
  }
  return _M0IP016_24default__implPB7Compare2gtGsE(a.rule_id, b.rule_id);
}
function _M0FP313STW135_2d202612moondocklint5rules17sort__diagnostics(diags) {
  const n = diags.len;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < n) {
      if (i < 0 || i >= diags.len) {
        $panic();
      }
      const key = diags.buf[i];
      let j = i - 1 | 0;
      while (true) {
        let _tmp$2;
        if (j >= 0) {
          const _bind = j;
          if (_bind < 0 || _bind >= diags.len) {
            $panic();
          }
          _tmp$2 = _M0FP313STW135_2d202612moondocklint5rules8diag__gt(diags.buf[_bind], key);
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          const _bind = j + 1 | 0;
          const _bind$2 = j;
          if (_bind$2 < 0 || _bind$2 >= diags.len) {
            $panic();
          }
          const _bind$3 = diags.buf[_bind$2];
          if (_bind < 0 || _bind >= diags.len) {
            $panic();
          }
          diags.buf[_bind] = _bind$3;
          j = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind = j + 1 | 0;
      if (_bind < 0 || _bind >= diags.len) {
        $panic();
      }
      diags.buf[_bind] = key;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP313STW135_2d202612moondocklint5rules5check(df, graph, config) {
  const raw = new _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast10DiagnosticE([], 0);
  const _bind = df.parse_warnings;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const pw = _bind$3[_];
      _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(raw, pw);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0FP313STW135_2d202612moondocklint5rules20run__security__rules(df, graph, raw);
  _M0FP313STW135_2d202612moondocklint5rules17run__cache__rules(graph, raw);
  _M0FP313STW135_2d202612moondocklint5rules35run__reliability__and__style__rules(df, graph, config.strict_pinning, raw);
  const filtered = new _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast10DiagnosticE([], 0);
  const _bind$4 = raw.len;
  const _bind$5 = raw.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const d = _bind$5[_];
      let ignored_by_cfg = false;
      const _bind$6 = config.ignored_rules;
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$3 = 0;
      while (true) {
        const _$2 = _tmp$3;
        if (_$2 < _bind$7) {
          const ign = _bind$8[_$2];
          if (_M0FP313STW135_2d202612moondocklint5rules19normalize__rule__id(ign) === d.rule_id) {
            ignored_by_cfg = true;
            break;
          }
          _tmp$3 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (!ignored_by_cfg && _M0MP313STW135_2d202612moondocklint3ast8Severity4rank(d.severity) >= _M0MP313STW135_2d202612moondocklint3ast8Severity4rank(config.min_severity)) {
        _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(filtered, d);
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0FP313STW135_2d202612moondocklint5rules17sort__diagnostics(filtered);
  return filtered;
}
function _M0FP313STW135_2d202612moondocklint5rules14compute__score(diagnostics) {
  let score = 100;
  const _bind = diagnostics.len;
  const _bind$2 = diagnostics.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      const _bind$3 = d.severity;
      let penalty;
      switch (_bind$3) {
        case 0: {
          penalty = 15;
          break;
        }
        case 1: {
          penalty = 7;
          break;
        }
        case 2: {
          penalty = 3;
          break;
        }
        default: {
          penalty = 1;
        }
      }
      score = score - penalty | 0;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (score < 0) {
    score = 0;
  }
  const grade = score >= 90 ? "A" : score >= 75 ? "B" : score >= 60 ? "C" : score >= 40 ? "D" : "F";
  return { _0: score, _1: grade };
}
function _M0FP313STW135_2d202612moondocklint5rules16has__shell__meta(s) {
  const chars = _M0MPC16string6String9to__array(s);
  let quote = -1;
  const _bind = chars.len;
  const _bind$2 = chars.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const c = _bind$2[_];
      const _bind$3 = quote;
      if (_bind$3 === -1) {
        if (c === 34 || c === 39) {
          quote = c;
        } else {
          if (c === 124 || (c === 38 || (c === 59 || (c === 36 || (c === 62 || (c === 60 || (c === 96 || (c === 42 || (c === 63 || c === 126))))))))) {
            return true;
          }
        }
      } else {
        const _Some = _bind$3;
        const _q = _Some;
        if (c === _q) {
          quote = -1;
        } else {
          if (_q === 34 && (c === 36 || c === 96)) {
            return true;
          }
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP313STW135_2d202612moondocklint5rules17escape__json__str(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 34: {
          const _p = "\\\"";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 92: {
          const _p$2 = "\\\\";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        case 10: {
          const _p$3 = "\\n";
          buf.val = `${buf.val}${_p$3}`;
          break;
        }
        case 13: {
          const _p$4 = "\\r";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        case 9: {
          const _p$5 = "\\t";
          buf.val = `${buf.val}${_p$5}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP313STW135_2d202612moondocklint5rules18format__exec__json(tokens) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < tokens.len) {
      if (i > 0) {
        const _p = ", ";
        buf.val = `${buf.val}${_p}`;
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
      if (i < 0 || i >= tokens.len) {
        $panic();
      }
      const _p = _M0FP313STW135_2d202612moondocklint5rules17escape__json__str(tokens.buf[i]);
      buf.val = `${buf.val}${_p}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
  return buf.val;
}
function _M0FP313STW135_2d202612moondocklint5rules14replace__first(haystack, needle, replacement) {
  const h = _M0MPC16string6String9to__array(haystack);
  const n = _M0MPC16string6String9to__array(needle);
  if (n.len === 0 || h.len < n.len) {
    return undefined;
  }
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i <= (h.len - n.len | 0)) {
      let matched = true;
      let _tmp$2 = 0;
      while (true) {
        const j = _tmp$2;
        if (j < n.len) {
          const _bind = i + j | 0;
          if (_bind < 0 || _bind >= h.len) {
            $panic();
          }
          const _tmp$3 = h.buf[_bind];
          if (j < 0 || j >= n.len) {
            $panic();
          }
          if (_tmp$3 !== n.buf[j]) {
            matched = false;
            break;
          }
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (matched) {
        const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        let _tmp$3 = 0;
        while (true) {
          const k = _tmp$3;
          if (k < i) {
            if (k < 0 || k >= h.len) {
              $panic();
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, h.buf[k]);
            _tmp$3 = k + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        buf.val = `${buf.val}${replacement}`;
        let _tmp$4 = i + n.len | 0;
        while (true) {
          const k = _tmp$4;
          if (k < h.len) {
            if (k < 0 || k >= h.len) {
              $panic();
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, h.buf[k]);
            _tmp$4 = k + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return buf.val;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP313STW135_2d202612moondocklint5rules15leading__indent(line) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = line.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = line.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = line.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 32 || _decoded_char === 9) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      } else {
        break;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP313STW135_2d202612moondocklint5rules7autofix(df) {
  const out_lines = new _M0TPB5ArrayGsE([], 0);
  const _bind = df.lines;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const l = _bind$3[_];
      _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(out_lines, l);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const applied = new _M0TPB5ArrayGRP313STW135_2d202612moondocklint5rules10AppliedFixE([], 0);
  const _bind$4 = df.instructions;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const inst = _bind$6[_];
      _L: {
        const idx = inst.span.start_line - 1 | 0;
        if (idx < 0 || idx >= out_lines.len) {
          break _L;
        }
        const is_single_line = inst.span.start_line === inst.span.end_line;
        let _tmp$3;
        const _p = inst.raw_keyword;
        const _p$2 = inst.keyword;
        if (!(_p === _p$2)) {
          _tmp$3 = !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL031");
        } else {
          _tmp$3 = false;
        }
        if (_tmp$3) {
          if (idx < 0 || idx >= out_lines.len) {
            $panic();
          }
          const _bind$7 = _M0FP313STW135_2d202612moondocklint5rules14replace__first(out_lines.buf[idx], inst.raw_keyword, inst.keyword);
          if (_bind$7 === undefined) {
          } else {
            const _Some = _bind$7;
            const _updated = _Some;
            if (idx < 0 || idx >= out_lines.len) {
              $panic();
            }
            out_lines.buf[idx] = _updated;
            const _tmp$4 = inst.span.start_line;
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$3 = "Uppercased instruction `";
            _string_builder.val = `${_string_builder.val}${_p$3}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, inst.raw_keyword);
            const _p$4 = "` -> `";
            _string_builder.val = `${_string_builder.val}${_p$4}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, inst.keyword);
            const _p$5 = "`";
            _string_builder.val = `${_string_builder.val}${_p$5}`;
            _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(applied, new _M0TP313STW135_2d202612moondocklint5rules10AppliedFix("MDL031", _tmp$4, _string_builder.val));
          }
        }
        const _bind$7 = inst.kind;
        switch (_bind$7.$tag) {
          case 17: {
            const _Maintainer = _bind$7;
            const _author = _Maintainer._0;
            if (is_single_line && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL028")) {
              if (idx < 0 || idx >= out_lines.len) {
                $panic();
              }
              const indent = _M0FP313STW135_2d202612moondocklint5rules15leading__indent(out_lines.buf[idx]);
              const cleaned = _M0FP313STW135_2d202612moondocklint5rules17escape__json__str(_author);
              const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              _M0MPB13StringBuilder13write__objectGsE(_string_builder, indent);
              const _p$3 = "LABEL org.opencontainers.image.authors=\"";
              _string_builder.val = `${_string_builder.val}${_p$3}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder, cleaned);
              const _p$4 = "\"";
              _string_builder.val = `${_string_builder.val}${_p$4}`;
              const _bind$8 = _string_builder.val;
              if (idx < 0 || idx >= out_lines.len) {
                $panic();
              }
              out_lines.buf[idx] = _bind$8;
              _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(applied, new _M0TP313STW135_2d202612moondocklint5rules10AppliedFix("MDL028", inst.span.start_line, "Replaced deprecated `MAINTAINER` with OCI `LABEL org.opencontainers.image.authors`"));
            }
            break;
          }
          case 4: {
            const _Env = _bind$7;
            const _kvs = _Env._0;
            const _is_legacy = _Env._1;
            if (_is_legacy && (is_single_line && (_kvs.len === 1 && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL029")))) {
              if (idx < 0 || idx >= out_lines.len) {
                $panic();
              }
              const indent = _M0FP313STW135_2d202612moondocklint5rules15leading__indent(out_lines.buf[idx]);
              if (0 >= _kvs.len) {
                $panic();
              }
              const key = _kvs.buf[0].key;
              if (0 >= _kvs.len) {
                $panic();
              }
              const _bind$8 = _kvs.buf[0].value;
              let val;
              if (_bind$8 === undefined) {
                val = "";
              } else {
                const _Some = _bind$8;
                val = _Some;
              }
              let formatted_val;
              if (_M0MPC16string6String8contains(val, _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2302) || _M0MPC16string6String8contains(val, _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2303)) {
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p$3 = "\"";
                _string_builder.val = `${_string_builder.val}${_p$3}`;
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP313STW135_2d202612moondocklint5rules17escape__json__str(val));
                const _p$4 = "\"";
                _string_builder.val = `${_string_builder.val}${_p$4}`;
                formatted_val = _string_builder.val;
              } else {
                formatted_val = val;
              }
              const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              _M0MPB13StringBuilder13write__objectGsE(_string_builder, indent);
              const _p$3 = "ENV ";
              _string_builder.val = `${_string_builder.val}${_p$3}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
              const _p$4 = "=";
              _string_builder.val = `${_string_builder.val}${_p$4}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder, formatted_val);
              const _bind$9 = _string_builder.val;
              if (idx < 0 || idx >= out_lines.len) {
                $panic();
              }
              out_lines.buf[idx] = _bind$9;
              const _tmp$4 = inst.span.start_line;
              const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p$5 = "Converted legacy `ENV ";
              _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, key);
              const _p$6 = " ...` to `ENV ";
              _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, key);
              const _p$7 = "=...`";
              _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
              _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(applied, new _M0TP313STW135_2d202612moondocklint5rules10AppliedFix("MDL029", _tmp$4, _string_builder$2.val));
            }
            break;
          }
          case 3: {
            const _Add = _bind$7;
            const _spec = _Add._0;
            if (!_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL003")) {
              const _p$3 = _spec.sources;
              let can_convert = !(_p$3.len === 0);
              const _bind$8 = _spec.sources;
              const _bind$9 = _bind$8.len;
              const _bind$10 = _bind$8.buf;
              let _tmp$4 = 0;
              while (true) {
                const _$2 = _tmp$4;
                if (_$2 < _bind$9) {
                  const src = _bind$10[_$2];
                  if (_M0FP313STW135_2d202612moondocklint5rules15is__remote__url(src) || _M0FP313STW135_2d202612moondocklint5rules17is__archive__path(src)) {
                    can_convert = false;
                  }
                  _tmp$4 = _$2 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              if (can_convert) {
                if (idx < 0 || idx >= out_lines.len) {
                  $panic();
                }
                const _bind$11 = _M0FP313STW135_2d202612moondocklint5rules14replace__first(out_lines.buf[idx], "ADD", "COPY");
                if (_bind$11 === undefined) {
                } else {
                  const _Some = _bind$11;
                  const _updated = _Some;
                  if (idx < 0 || idx >= out_lines.len) {
                    $panic();
                  }
                  out_lines.buf[idx] = _updated;
                  _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(applied, new _M0TP313STW135_2d202612moondocklint5rules10AppliedFix("MDL003", inst.span.start_line, "Replaced local `ADD` with `COPY`"));
                }
              }
            }
            break;
          }
          case 2: {
            const _Copy = _bind$7;
            const _spec$2 = _Copy._0;
            let _tmp$4;
            if (is_single_line) {
              let _tmp$5;
              if (!_spec$2.is_heredoc) {
                let _tmp$6;
                if (_spec$2.sources.len > 1) {
                  let _tmp$7;
                  const _p$3 = _spec$2.dest;
                  const _p$4 = "";
                  if (!(_p$3 === _p$4)) {
                    _tmp$7 = !_M0MPC16string6String11has__suffix(_spec$2.dest, _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2304) && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL030");
                  } else {
                    _tmp$7 = false;
                  }
                  _tmp$6 = _tmp$7;
                } else {
                  _tmp$6 = false;
                }
                _tmp$5 = _tmp$6;
              } else {
                _tmp$5 = false;
              }
              _tmp$4 = _tmp$5;
            } else {
              _tmp$4 = false;
            }
            if (_tmp$4) {
              if (idx < 0 || idx >= out_lines.len) {
                $panic();
              }
              const line = out_lines.buf[idx];
              const _bind$8 = _spec$2.dest;
              if (_M0MPC16string6String11has__suffix(line, new _M0TPC16string10StringView(_bind$8, 0, _bind$8.length))) {
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, line);
                const _p$3 = "/";
                _string_builder.val = `${_string_builder.val}${_p$3}`;
                const _bind$9 = _string_builder.val;
                if (idx < 0 || idx >= out_lines.len) {
                  $panic();
                }
                out_lines.buf[idx] = _bind$9;
                const _tmp$5 = inst.span.start_line;
                const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p$4 = "Appended trailing `/` to multi-source `COPY` destination `";
                _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
                _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _spec$2.dest);
                const _p$5 = "`";
                _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
                _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(applied, new _M0TP313STW135_2d202612moondocklint5rules10AppliedFix("MDL030", _tmp$5, _string_builder$2.val));
              }
            }
            break;
          }
          case 10: {
            const _Cmd = _bind$7;
            const _x = _Cmd._0;
            if (_x.$tag === 1) {
              const _Shell = _x;
              const _cmd = _Shell._0;
              if (is_single_line && (!_M0FP313STW135_2d202612moondocklint5rules16has__shell__meta(_cmd) && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL026"))) {
                const tokens = _M0FP313STW135_2d202612moondocklint6parser20split__shell__tokens(_cmd);
                if (!(tokens.len === 0)) {
                  if (idx < 0 || idx >= out_lines.len) {
                    $panic();
                  }
                  const indent = _M0FP313STW135_2d202612moondocklint5rules15leading__indent(out_lines.buf[idx]);
                  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  _M0MPB13StringBuilder13write__objectGsE(_string_builder, indent);
                  const _p$3 = "CMD ";
                  _string_builder.val = `${_string_builder.val}${_p$3}`;
                  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP313STW135_2d202612moondocklint5rules18format__exec__json(tokens));
                  const _bind$8 = _string_builder.val;
                  if (idx < 0 || idx >= out_lines.len) {
                    $panic();
                  }
                  out_lines.buf[idx] = _bind$8;
                  _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(applied, new _M0TP313STW135_2d202612moondocklint5rules10AppliedFix("MDL026", inst.span.start_line, "Converted shell-form `CMD` to JSON exec form"));
                }
              }
            }
            break;
          }
          case 11: {
            const _Entrypoint = _bind$7;
            const _x$2 = _Entrypoint._0;
            if (_x$2.$tag === 1) {
              const _Shell = _x$2;
              const _cmd = _Shell._0;
              if (is_single_line && (!_M0FP313STW135_2d202612moondocklint5rules16has__shell__meta(_cmd) && !_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL026"))) {
                const tokens = _M0FP313STW135_2d202612moondocklint6parser20split__shell__tokens(_cmd);
                if (!(tokens.len === 0)) {
                  if (idx < 0 || idx >= out_lines.len) {
                    $panic();
                  }
                  const indent = _M0FP313STW135_2d202612moondocklint5rules15leading__indent(out_lines.buf[idx]);
                  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  _M0MPB13StringBuilder13write__objectGsE(_string_builder, indent);
                  const _p$3 = "ENTRYPOINT ";
                  _string_builder.val = `${_string_builder.val}${_p$3}`;
                  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP313STW135_2d202612moondocklint5rules18format__exec__json(tokens));
                  const _bind$8 = _string_builder.val;
                  if (idx < 0 || idx >= out_lines.len) {
                    $panic();
                  }
                  out_lines.buf[idx] = _bind$8;
                  _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(applied, new _M0TP313STW135_2d202612moondocklint5rules10AppliedFix("MDL026", inst.span.start_line, "Converted shell-form `ENTRYPOINT` to JSON exec form"));
                }
              }
            }
            break;
          }
          case 1: {
            const _Run = _bind$7;
            const _flags = _Run._0;
            const _form = _Run._1;
            const cmd = _M0FP313STW135_2d202612moondocklint5rules13command__text(_form);
            const uses_cache = _M0FP313STW135_2d202612moondocklint5rules17has__cache__mount(_flags);
            let _tmp$5 = inst.span.start_line - 1 | 0;
            while (true) {
              const ln_i = _tmp$5;
              if (ln_i <= (inst.span.end_line - 1 | 0)) {
                _L$2: {
                  if (ln_i < 0 || ln_i >= out_lines.len) {
                    break _L$2;
                  }
                  let _tmp$6;
                  if (!uses_cache) {
                    let _tmp$7;
                    if (_M0FP313STW135_2d202612moondocklint5rules33has__apk__add__without__no__cache(cmd)) {
                      let _tmp$8;
                      if (!_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL014")) {
                        let _tmp$9;
                        if (ln_i < 0 || ln_i >= out_lines.len) {
                          $panic();
                        }
                        if (_M0MPC16string6String8contains(out_lines.buf[ln_i], _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2305)) {
                          if (ln_i < 0 || ln_i >= out_lines.len) {
                            $panic();
                          }
                          _tmp$9 = !_M0MPC16string6String8contains(out_lines.buf[ln_i], _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2306);
                        } else {
                          _tmp$9 = false;
                        }
                        _tmp$8 = _tmp$9;
                      } else {
                        _tmp$8 = false;
                      }
                      _tmp$7 = _tmp$8;
                    } else {
                      _tmp$7 = false;
                    }
                    _tmp$6 = _tmp$7;
                  } else {
                    _tmp$6 = false;
                  }
                  if (_tmp$6) {
                    if (ln_i < 0 || ln_i >= out_lines.len) {
                      $panic();
                    }
                    const _bind$8 = _M0FP313STW135_2d202612moondocklint5rules14replace__first(out_lines.buf[ln_i], "apk add ", "apk add --no-cache ");
                    if (_bind$8 === undefined) {
                    } else {
                      const _Some = _bind$8;
                      const _updated = _Some;
                      if (ln_i < 0 || ln_i >= out_lines.len) {
                        $panic();
                      }
                      out_lines.buf[ln_i] = _updated;
                      _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(applied, new _M0TP313STW135_2d202612moondocklint5rules10AppliedFix("MDL014", ln_i + 1 | 0, "Added `--no-cache` to `apk add`"));
                    }
                  }
                  let _tmp$7;
                  if (!uses_cache) {
                    let _tmp$8;
                    if (_M0FP313STW135_2d202612moondocklint5rules37has__pip__install__without__no__cache(cmd)) {
                      let _tmp$9;
                      if (!_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL015")) {
                        if (ln_i < 0 || ln_i >= out_lines.len) {
                          $panic();
                        }
                        _tmp$9 = !_M0MPC16string6String8contains(out_lines.buf[ln_i], _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2307);
                      } else {
                        _tmp$9 = false;
                      }
                      _tmp$8 = _tmp$9;
                    } else {
                      _tmp$8 = false;
                    }
                    _tmp$7 = _tmp$8;
                  } else {
                    _tmp$7 = false;
                  }
                  if (_tmp$7) {
                    if (ln_i < 0 || ln_i >= out_lines.len) {
                      $panic();
                    }
                    if (_M0MPC16string6String8contains(out_lines.buf[ln_i], _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2308)) {
                      if (ln_i < 0 || ln_i >= out_lines.len) {
                        $panic();
                      }
                      const _bind$8 = _M0FP313STW135_2d202612moondocklint5rules14replace__first(out_lines.buf[ln_i], "pip3 install ", "pip3 install --no-cache-dir ");
                      if (_bind$8 === undefined) {
                      } else {
                        const _Some = _bind$8;
                        const _updated = _Some;
                        if (ln_i < 0 || ln_i >= out_lines.len) {
                          $panic();
                        }
                        out_lines.buf[ln_i] = _updated;
                        _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(applied, new _M0TP313STW135_2d202612moondocklint5rules10AppliedFix("MDL015", ln_i + 1 | 0, "Added `--no-cache-dir` to `pip3 install`"));
                      }
                    } else {
                      if (ln_i < 0 || ln_i >= out_lines.len) {
                        $panic();
                      }
                      if (_M0MPC16string6String8contains(out_lines.buf[ln_i], _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2309)) {
                        if (ln_i < 0 || ln_i >= out_lines.len) {
                          $panic();
                        }
                        const _bind$8 = _M0FP313STW135_2d202612moondocklint5rules14replace__first(out_lines.buf[ln_i], "pip install ", "pip install --no-cache-dir ");
                        if (_bind$8 === undefined) {
                        } else {
                          const _Some = _bind$8;
                          const _updated = _Some;
                          if (ln_i < 0 || ln_i >= out_lines.len) {
                            $panic();
                          }
                          out_lines.buf[ln_i] = _updated;
                          _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(applied, new _M0TP313STW135_2d202612moondocklint5rules10AppliedFix("MDL015", ln_i + 1 | 0, "Added `--no-cache-dir` to `pip install`"));
                        }
                      }
                    }
                  }
                  let _tmp$8;
                  if (_M0FP313STW135_2d202612moondocklint5rules17has__apt__install(cmd)) {
                    let _tmp$9;
                    if (!_M0MPC16string6String8contains(cmd, _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2310)) {
                      let _tmp$10;
                      if (!_M0FP313STW135_2d202612moondocklint5rules17is__inst__ignored(inst, "MDL012")) {
                        let _tmp$11;
                        if (ln_i < 0 || ln_i >= out_lines.len) {
                          $panic();
                        }
                        if (_M0MPC16string6String8contains(out_lines.buf[ln_i], _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2311)) {
                          if (ln_i < 0 || ln_i >= out_lines.len) {
                            $panic();
                          }
                          _tmp$11 = !_M0MPC16string6String8contains(out_lines.buf[ln_i], _M0FP313STW135_2d202612moondocklint5rules7autofixN6recordS2312);
                        } else {
                          _tmp$11 = false;
                        }
                        _tmp$10 = _tmp$11;
                      } else {
                        _tmp$10 = false;
                      }
                      _tmp$9 = _tmp$10;
                    } else {
                      _tmp$9 = false;
                    }
                    _tmp$8 = _tmp$9;
                  } else {
                    _tmp$8 = false;
                  }
                  if (_tmp$8) {
                    if (ln_i < 0 || ln_i >= out_lines.len) {
                      $panic();
                    }
                    const _bind$8 = _M0FP313STW135_2d202612moondocklint5rules14replace__first(out_lines.buf[ln_i], "apt-get install ", "apt-get install --no-install-recommends ");
                    if (_bind$8 === undefined) {
                    } else {
                      const _Some = _bind$8;
                      const _updated = _Some;
                      if (ln_i < 0 || ln_i >= out_lines.len) {
                        $panic();
                      }
                      out_lines.buf[ln_i] = _updated;
                      _M0MPC15array5Array4pushGRP313STW135_2d202612moondocklint3ast10DiagnosticE(applied, new _M0TP313STW135_2d202612moondocklint5rules10AppliedFix("MDL012", ln_i + 1 | 0, "Added `--no-install-recommends` to `apt-get install`"));
                    }
                  }
                  break _L$2;
                }
                _tmp$5 = ln_i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            break;
          }
        }
        break _L;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if (i < out_lines.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
      }
      if (i < 0 || i >= out_lines.len) {
        $panic();
      }
      const _p = out_lines.buf[i];
      buf.val = `${buf.val}${_p}`;
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP313STW135_2d202612moondocklint5rules9FixResult(buf.val, applied);
}
function _M0FP313STW135_2d202612moondocklint5rules10all__rules() {
  return new _M0TPB5ArrayGRP313STW135_2d202612moondocklint3ast8RuleInfoE([_M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2414, new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL002", "Possible hardcoded secret in ENV or ARG", 0, 0, false, undefined, "Avoid embedding secrets, passwords, API keys, or tokens in ENV/ARG instructions; use BuildKit secret mounts or runtime env injection."), _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2416, new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL004", "Piping remote script directly to shell", 0, 0, false, undefined, "Piping curl/wget directly into sh/bash executes unverified remote code during build."), _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2418, new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL006", "Overly permissive chmod (777 / a+w / o+w)", 0, 0, false, undefined, "Granting world-writable permissions (chmod 777) weakens container filesystem isolation."), new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL007", "Missing HEALTHCHECK in final stage", 2, 0, false, undefined, "Define a HEALTHCHECK instruction in the final runtime stage so orchestrators can verify container readiness."), _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2420, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2422, new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL010", "Layer cache busting before dependency install", 1, 1, false, undefined, "Copying the entire build context (`COPY . .`) before installing dependencies invalidates the dependency cache on every source file change."), _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2424, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2426, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2428, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2430, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2432, new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL016", "Prefer npm ci over npm install", 2, 1, false, undefined, "Use `npm ci` in Docker builds for deterministic lockfile installs and faster CI builds."), _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2434, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2436, new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL019", "Unused build stage", 1, 2, false, undefined, "This build stage is not reachable from the final target stage via `COPY --from` or `FROM`."), _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2438, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2440, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2442, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2444, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2446, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2448, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2450, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2452, _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2454, new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL029", "Legacy ENV key value syntax", 3, 4, true, undefined, "Prefer `ENV KEY=VALUE` over legacy `ENV KEY VALUE` syntax."), _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2456, new _M0TP313STW135_2d202612moondocklint3ast8RuleInfo("MDL031", "Instruction keyword should be UPPERCASE", 3, 4, true, undefined, "Dockerfile convention uses UPPERCASE instruction keywords (e.g., `FROM`, `RUN`, `COPY`) for readability."), _M0FP313STW135_2d202612moondocklint5rules10all__rulesN6recordS2458], 32);
}
function _M0FP313STW135_2d202612moondocklint6report12escape__json(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 34: {
          const _p = "\\\"";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 92: {
          const _p$2 = "\\\\";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        case 10: {
          const _p$3 = "\\n";
          buf.val = `${buf.val}${_p$3}`;
          break;
        }
        case 13: {
          const _p$4 = "\\r";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        case 9: {
          const _p$5 = "\\t";
          buf.val = `${buf.val}${_p$5}`;
          break;
        }
        default: {
          if (_decoded_char < 32) {
            const _p$6 = " ";
            buf.val = `${buf.val}${_p$6}`;
          } else {
            _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
          }
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP313STW135_2d202612moondocklint6report14count__summary(diags) {
  let errors = 0;
  let warnings = 0;
  let infos = 0;
  let styles = 0;
  let fixable = 0;
  const _bind = diags.len;
  const _bind$2 = diags.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      const _bind$3 = d.severity;
      switch (_bind$3) {
        case 0: {
          errors = errors + 1 | 0;
          break;
        }
        case 1: {
          warnings = warnings + 1 | 0;
          break;
        }
        case 2: {
          infos = infos + 1 | 0;
          break;
        }
        default: {
          styles = styles + 1 | 0;
        }
      }
      if (d.fixable) {
        fixable = fixable + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return { _0: errors, _1: warnings, _2: infos, _3: styles, _4: fixable };
}
function _M0FP313STW135_2d202612moondocklint6report12format__json(result) {
  const _bind = _M0FP313STW135_2d202612moondocklint6report14count__summary(result.diagnostics);
  const _errors = _bind._0;
  const _warnings = _bind._1;
  const _infos = _bind._2;
  const _styles = _bind._3;
  const _fixable = _bind._4;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\n";
  buf.val = `${buf.val}${_p}`;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$2 = "  \"file\": \"";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP313STW135_2d202612moondocklint6report12escape__json(result.dockerfile.source_name));
  const _p$3 = "\",\n";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  const _p$4 = _string_builder.val;
  buf.val = `${buf.val}${_p$4}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$5 = "  \"score\": ";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, result.score);
  const _p$6 = ",\n";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  const _p$7 = _string_builder$2.val;
  buf.val = `${buf.val}${_p$7}`;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$8 = "  \"grade\": \"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$8}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, result.grade);
  const _p$9 = "\",\n";
  _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
  const _p$10 = _string_builder$3.val;
  buf.val = `${buf.val}${_p$10}`;
  const _p$11 = "  \"summary\": {\n";
  buf.val = `${buf.val}${_p$11}`;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$12 = "    \"total\": ";
  _string_builder$4.val = `${_string_builder$4.val}${_p$12}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, result.diagnostics.len);
  const _p$13 = ",\n";
  _string_builder$4.val = `${_string_builder$4.val}${_p$13}`;
  const _p$14 = _string_builder$4.val;
  buf.val = `${buf.val}${_p$14}`;
  const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$15 = "    \"errors\": ";
  _string_builder$5.val = `${_string_builder$5.val}${_p$15}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, _errors);
  const _p$16 = ",\n";
  _string_builder$5.val = `${_string_builder$5.val}${_p$16}`;
  const _p$17 = _string_builder$5.val;
  buf.val = `${buf.val}${_p$17}`;
  const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$18 = "    \"warnings\": ";
  _string_builder$6.val = `${_string_builder$6.val}${_p$18}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, _warnings);
  const _p$19 = ",\n";
  _string_builder$6.val = `${_string_builder$6.val}${_p$19}`;
  const _p$20 = _string_builder$6.val;
  buf.val = `${buf.val}${_p$20}`;
  const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$21 = "    \"info\": ";
  _string_builder$7.val = `${_string_builder$7.val}${_p$21}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$7, _infos);
  const _p$22 = ",\n";
  _string_builder$7.val = `${_string_builder$7.val}${_p$22}`;
  const _p$23 = _string_builder$7.val;
  buf.val = `${buf.val}${_p$23}`;
  const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$24 = "    \"style\": ";
  _string_builder$8.val = `${_string_builder$8.val}${_p$24}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, _styles);
  const _p$25 = ",\n";
  _string_builder$8.val = `${_string_builder$8.val}${_p$25}`;
  const _p$26 = _string_builder$8.val;
  buf.val = `${buf.val}${_p$26}`;
  const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$27 = "    \"fixable\": ";
  _string_builder$9.val = `${_string_builder$9.val}${_p$27}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$9, _fixable);
  const _p$28 = ",\n";
  _string_builder$9.val = `${_string_builder$9.val}${_p$28}`;
  const _p$29 = _string_builder$9.val;
  buf.val = `${buf.val}${_p$29}`;
  const _string_builder$10 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$30 = "    \"stages\": ";
  _string_builder$10.val = `${_string_builder$10.val}${_p$30}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$10, result.graph.stages.len);
  const _p$31 = ",\n";
  _string_builder$10.val = `${_string_builder$10.val}${_p$31}`;
  const _p$32 = _string_builder$10.val;
  buf.val = `${buf.val}${_p$32}`;
  const _string_builder$11 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$33 = "    \"unused_stages\": ";
  _string_builder$11.val = `${_string_builder$11.val}${_p$33}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$11, result.graph.unused_stages.len);
  const _p$34 = "\n";
  _string_builder$11.val = `${_string_builder$11.val}${_p$34}`;
  const _p$35 = _string_builder$11.val;
  buf.val = `${buf.val}${_p$35}`;
  const _p$36 = "  },\n";
  buf.val = `${buf.val}${_p$36}`;
  const _p$37 = "  \"stages\": [";
  buf.val = `${buf.val}${_p$37}`;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < result.graph.stages.len) {
      const _bind$2 = result.graph.stages;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const st = _bind$2.buf[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      const _bind$3 = st.alias_name;
      let alias_json;
      if (_bind$3 === undefined) {
        alias_json = "null";
      } else {
        const _Some = _bind$3;
        const _a = _Some;
        const _string_builder$12 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$38 = "\"";
        _string_builder$12.val = `${_string_builder$12.val}${_p$38}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$12, _M0FP313STW135_2d202612moondocklint6report12escape__json(_a));
        const _p$39 = "\"";
        _string_builder$12.val = `${_string_builder$12.val}${_p$39}`;
        alias_json = _string_builder$12.val;
      }
      const img = _M0FP313STW135_2d202612moondocklint5graph19format__from__image(st.from_spec);
      const _string_builder$12 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$38 = "\n    {\"index\": ";
      _string_builder$12.val = `${_string_builder$12.val}${_p$38}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$12, st.index);
      const _p$39 = ", \"alias\": ";
      _string_builder$12.val = `${_string_builder$12.val}${_p$39}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$12, alias_json);
      const _p$40 = ", \"image\": \"";
      _string_builder$12.val = `${_string_builder$12.val}${_p$40}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$12, _M0FP313STW135_2d202612moondocklint6report12escape__json(img));
      const _p$41 = "\", \"line\": ";
      _string_builder$12.val = `${_string_builder$12.val}${_p$41}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$12, st.span.start_line);
      const _p$42 = "}";
      _string_builder$12.val = `${_string_builder$12.val}${_p$42}`;
      const _p$43 = _string_builder$12.val;
      buf.val = `${buf.val}${_p$43}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$38 = result.graph.stages;
  if (!(_p$38.len === 0)) {
    const _p$39 = "\n  ";
    buf.val = `${buf.val}${_p$39}`;
  }
  const _p$39 = "],\n";
  buf.val = `${buf.val}${_p$39}`;
  const _p$40 = "  \"edges\": [";
  buf.val = `${buf.val}${_p$40}`;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < result.graph.edges.len) {
      const _bind$2 = result.graph.edges;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const e = _bind$2.buf[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      const _string_builder$12 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$41 = "\n    {\"from\": ";
      _string_builder$12.val = `${_string_builder$12.val}${_p$41}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$12, e.provider_stage);
      const _p$42 = ", \"to\": ";
      _string_builder$12.val = `${_string_builder$12.val}${_p$42}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$12, e.consumer_stage);
      const _p$43 = ", \"reason\": \"";
      _string_builder$12.val = `${_string_builder$12.val}${_p$43}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$12, _M0FP313STW135_2d202612moondocklint6report12escape__json(e.reason));
      const _p$44 = "\", \"line\": ";
      _string_builder$12.val = `${_string_builder$12.val}${_p$44}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$12, e.line);
      const _p$45 = "}";
      _string_builder$12.val = `${_string_builder$12.val}${_p$45}`;
      const _p$46 = _string_builder$12.val;
      buf.val = `${buf.val}${_p$46}`;
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$41 = result.graph.edges;
  if (!(_p$41.len === 0)) {
    const _p$42 = "\n  ";
    buf.val = `${buf.val}${_p$42}`;
  }
  const _p$42 = "],\n";
  buf.val = `${buf.val}${_p$42}`;
  const _p$43 = "  \"diagnostics\": [";
  buf.val = `${buf.val}${_p$43}`;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if (i < result.diagnostics.len) {
      const _bind$2 = result.diagnostics;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const d = _bind$2.buf[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      const _p$44 = "\n    {\n";
      buf.val = `${buf.val}${_p$44}`;
      const _string_builder$12 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$45 = "      \"rule_id\": \"";
      _string_builder$12.val = `${_string_builder$12.val}${_p$45}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$12, _M0FP313STW135_2d202612moondocklint6report12escape__json(d.rule_id));
      const _p$46 = "\",\n";
      _string_builder$12.val = `${_string_builder$12.val}${_p$46}`;
      const _p$47 = _string_builder$12.val;
      buf.val = `${buf.val}${_p$47}`;
      const _string_builder$13 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$48 = "      \"severity\": \"";
      _string_builder$13.val = `${_string_builder$13.val}${_p$48}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$13, _M0MP313STW135_2d202612moondocklint3ast8Severity5label(d.severity));
      const _p$49 = "\",\n";
      _string_builder$13.val = `${_string_builder$13.val}${_p$49}`;
      const _p$50 = _string_builder$13.val;
      buf.val = `${buf.val}${_p$50}`;
      const _string_builder$14 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$51 = "      \"category\": \"";
      _string_builder$14.val = `${_string_builder$14.val}${_p$51}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$14, _M0MP313STW135_2d202612moondocklint3ast8Category5label(d.category));
      const _p$52 = "\",\n";
      _string_builder$14.val = `${_string_builder$14.val}${_p$52}`;
      const _p$53 = _string_builder$14.val;
      buf.val = `${buf.val}${_p$53}`;
      const _string_builder$15 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$54 = "      \"start_line\": ";
      _string_builder$15.val = `${_string_builder$15.val}${_p$54}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$15, d.span.start_line);
      const _p$55 = ",\n";
      _string_builder$15.val = `${_string_builder$15.val}${_p$55}`;
      const _p$56 = _string_builder$15.val;
      buf.val = `${buf.val}${_p$56}`;
      const _string_builder$16 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$57 = "      \"end_line\": ";
      _string_builder$16.val = `${_string_builder$16.val}${_p$57}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$16, d.span.end_line);
      const _p$58 = ",\n";
      _string_builder$16.val = `${_string_builder$16.val}${_p$58}`;
      const _p$59 = _string_builder$16.val;
      buf.val = `${buf.val}${_p$59}`;
      const _string_builder$17 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$60 = "      \"message\": \"";
      _string_builder$17.val = `${_string_builder$17.val}${_p$60}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$17, _M0FP313STW135_2d202612moondocklint6report12escape__json(d.message));
      const _p$61 = "\",\n";
      _string_builder$17.val = `${_string_builder$17.val}${_p$61}`;
      const _p$62 = _string_builder$17.val;
      buf.val = `${buf.val}${_p$62}`;
      const _string_builder$18 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$63 = "      \"suggestion\": \"";
      _string_builder$18.val = `${_string_builder$18.val}${_p$63}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$18, _M0FP313STW135_2d202612moondocklint6report12escape__json(d.suggestion));
      const _p$64 = "\",\n";
      _string_builder$18.val = `${_string_builder$18.val}${_p$64}`;
      const _p$65 = _string_builder$18.val;
      buf.val = `${buf.val}${_p$65}`;
      const _string_builder$19 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$66 = "      \"fixable\": ";
      _string_builder$19.val = `${_string_builder$19.val}${_p$66}`;
      _M0MPB13StringBuilder13write__objectGbE(_string_builder$19, d.fixable);
      const _p$67 = "\n";
      _string_builder$19.val = `${_string_builder$19.val}${_p$67}`;
      const _p$68 = _string_builder$19.val;
      buf.val = `${buf.val}${_p$68}`;
      const _p$69 = "    }";
      buf.val = `${buf.val}${_p$69}`;
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$44 = result.diagnostics;
  if (!(_p$44.len === 0)) {
    const _p$45 = "\n  ";
    buf.val = `${buf.val}${_p$45}`;
  }
  const _p$45 = "]\n}\n";
  buf.val = `${buf.val}${_p$45}`;
  return buf.val;
}
function _M0FP313STW135_2d202612moondocklint6report13format__sarif(result) {
  const catalog = _M0FP313STW135_2d202612moondocklint5rules10all__rules();
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\n";
  buf.val = `${buf.val}${_p}`;
  const _p$2 = "  \"$schema\": \"https://json.schemastore.org/sarif-2.1.0.json\",\n";
  buf.val = `${buf.val}${_p$2}`;
  const _p$3 = "  \"version\": \"2.1.0\",\n";
  buf.val = `${buf.val}${_p$3}`;
  const _p$4 = "  \"runs\": [\n    {\n";
  buf.val = `${buf.val}${_p$4}`;
  const _p$5 = "      \"tool\": {\n";
  buf.val = `${buf.val}${_p$5}`;
  const _p$6 = "        \"driver\": {\n";
  buf.val = `${buf.val}${_p$6}`;
  const _p$7 = "          \"name\": \"MoonDockLint\",\n";
  buf.val = `${buf.val}${_p$7}`;
  const _p$8 = "          \"version\": \"0.1.0\",\n";
  buf.val = `${buf.val}${_p$8}`;
  const _p$9 = "          \"informationUri\": \"https://github.com/STW135-2026/moondocklint\",\n";
  buf.val = `${buf.val}${_p$9}`;
  const _p$10 = "          \"rules\": [";
  buf.val = `${buf.val}${_p$10}`;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < catalog.len) {
      if (i < 0 || i >= catalog.len) {
        $panic();
      }
      const r = catalog.buf[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      const _p$11 = "\n            {\n";
      buf.val = `${buf.val}${_p$11}`;
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$12 = "              \"id\": \"";
      _string_builder.val = `${_string_builder.val}${_p$12}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP313STW135_2d202612moondocklint6report12escape__json(r.id));
      const _p$13 = "\",\n";
      _string_builder.val = `${_string_builder.val}${_p$13}`;
      const _p$14 = _string_builder.val;
      buf.val = `${buf.val}${_p$14}`;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$15 = "              \"shortDescription\": {\"text\": \"";
      _string_builder$2.val = `${_string_builder$2.val}${_p$15}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP313STW135_2d202612moondocklint6report12escape__json(r.title));
      const _p$16 = "\"},\n";
      _string_builder$2.val = `${_string_builder$2.val}${_p$16}`;
      const _p$17 = _string_builder$2.val;
      buf.val = `${buf.val}${_p$17}`;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$18 = "              \"fullDescription\": {\"text\": \"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$18}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP313STW135_2d202612moondocklint6report12escape__json(r.description));
      const _p$19 = "\"},\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$19}`;
      const _p$20 = _string_builder$3.val;
      buf.val = `${buf.val}${_p$20}`;
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$21 = "              \"defaultConfiguration\": {\"level\": \"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$21}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0MP313STW135_2d202612moondocklint3ast8Severity12sarif__level(r.severity));
      const _p$22 = "\"}\n";
      _string_builder$4.val = `${_string_builder$4.val}${_p$22}`;
      const _p$23 = _string_builder$4.val;
      buf.val = `${buf.val}${_p$23}`;
      const _p$24 = "            }";
      buf.val = `${buf.val}${_p$24}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$11 = "\n          ]\n        }\n      },\n";
  buf.val = `${buf.val}${_p$11}`;
  const _p$12 = "      \"results\": [";
  buf.val = `${buf.val}${_p$12}`;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < result.diagnostics.len) {
      const _bind = result.diagnostics;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const d = _bind.buf[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      const _p$13 = "\n        {\n";
      buf.val = `${buf.val}${_p$13}`;
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$14 = "          \"ruleId\": \"";
      _string_builder.val = `${_string_builder.val}${_p$14}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP313STW135_2d202612moondocklint6report12escape__json(d.rule_id));
      const _p$15 = "\",\n";
      _string_builder.val = `${_string_builder.val}${_p$15}`;
      const _p$16 = _string_builder.val;
      buf.val = `${buf.val}${_p$16}`;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$17 = "          \"level\": \"";
      _string_builder$2.val = `${_string_builder$2.val}${_p$17}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0MP313STW135_2d202612moondocklint3ast8Severity12sarif__level(d.severity));
      const _p$18 = "\",\n";
      _string_builder$2.val = `${_string_builder$2.val}${_p$18}`;
      const _p$19 = _string_builder$2.val;
      buf.val = `${buf.val}${_p$19}`;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$20 = "          \"message\": {\"text\": \"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$20}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP313STW135_2d202612moondocklint6report12escape__json(d.message));
      const _p$21 = " Hint: ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$21}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP313STW135_2d202612moondocklint6report12escape__json(d.suggestion));
      const _p$22 = "\"},\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$22}`;
      const _p$23 = _string_builder$3.val;
      buf.val = `${buf.val}${_p$23}`;
      const _p$24 = "          \"locations\": [\n            {\n";
      buf.val = `${buf.val}${_p$24}`;
      const _p$25 = "              \"physicalLocation\": {\n";
      buf.val = `${buf.val}${_p$25}`;
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$26 = "                \"artifactLocation\": {\"uri\": \"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$26}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP313STW135_2d202612moondocklint6report12escape__json(result.dockerfile.source_name));
      const _p$27 = "\"},\n";
      _string_builder$4.val = `${_string_builder$4.val}${_p$27}`;
      const _p$28 = _string_builder$4.val;
      buf.val = `${buf.val}${_p$28}`;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$29 = "                \"region\": {\"startLine\": ";
      _string_builder$5.val = `${_string_builder$5.val}${_p$29}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, d.span.start_line);
      const _p$30 = ", \"endLine\": ";
      _string_builder$5.val = `${_string_builder$5.val}${_p$30}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, d.span.end_line);
      const _p$31 = "}\n";
      _string_builder$5.val = `${_string_builder$5.val}${_p$31}`;
      const _p$32 = _string_builder$5.val;
      buf.val = `${buf.val}${_p$32}`;
      const _p$33 = "              }\n            }\n          ]\n";
      buf.val = `${buf.val}${_p$33}`;
      const _p$34 = "        }";
      buf.val = `${buf.val}${_p$34}`;
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$13 = result.diagnostics;
  if (!(_p$13.len === 0)) {
    const _p$14 = "\n      ";
    buf.val = `${buf.val}${_p$14}`;
  }
  const _p$14 = "]\n    }\n  ]\n}\n";
  buf.val = `${buf.val}${_p$14}`;
  return buf.val;
}
function _M0FP313STW135_2d202612moondocklint6report16escape__md__cell(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 124) {
        const _p = "\\|";
        buf.val = `${buf.val}${_p}`;
      } else {
        if (_decoded_char === 10) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP313STW135_2d202612moondocklint6report16format__markdown(result) {
  const _bind = _M0FP313STW135_2d202612moondocklint6report14count__summary(result.diagnostics);
  const _errors = _bind._0;
  const _warnings = _bind._1;
  const _infos = _bind._2;
  const _styles = _bind._3;
  const _fixable = _bind._4;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "## MoonDockLint Report: `";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, result.dockerfile.source_name);
  const _p$2 = "`\n\n";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  const _p$3 = _string_builder.val;
  buf.val = `${buf.val}${_p$3}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$4 = "**Health Score:** `";
  _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, result.score);
  const _p$5 = "/100` (Grade **";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, result.grade);
  const _p$6 = "**) | **Stages:** ";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, result.graph.stages.len);
  const _p$7 = " | **Issues:** ";
  _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _errors);
  const _p$8 = " errors, ";
  _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _warnings);
  const _p$9 = " warnings, ";
  _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _infos);
  const _p$10 = " info, ";
  _string_builder$2.val = `${_string_builder$2.val}${_p$10}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _styles);
  const _p$11 = " style | **Auto-fixable:** ";
  _string_builder$2.val = `${_string_builder$2.val}${_p$11}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _fixable);
  const _p$12 = "\n\n";
  _string_builder$2.val = `${_string_builder$2.val}${_p$12}`;
  const _p$13 = _string_builder$2.val;
  buf.val = `${buf.val}${_p$13}`;
  const _p$14 = result.diagnostics;
  if (_p$14.len === 0) {
    const _p$15 = "All checks passed with zero issues.\n\n";
    buf.val = `${buf.val}${_p$15}`;
  } else {
    const _p$15 = "| Line | Severity | Rule | Category | Message | Suggestion |\n";
    buf.val = `${buf.val}${_p$15}`;
    const _p$16 = "| :--- | :--- | :--- | :--- | :--- | :--- |\n";
    buf.val = `${buf.val}${_p$16}`;
    const _bind$2 = result.diagnostics;
    const _bind$3 = _bind$2.len;
    const _bind$4 = _bind$2.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$3) {
        const d = _bind$4[_];
        let loc;
        if (d.span.start_line === d.span.end_line) {
          const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$17 = "L";
          _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, d.span.start_line);
          loc = _string_builder$3.val;
        } else {
          const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$17 = "L";
          _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, d.span.start_line);
          const _p$18 = "-L";
          _string_builder$3.val = `${_string_builder$3.val}${_p$18}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, d.span.end_line);
          loc = _string_builder$3.val;
        }
        const msg = _M0FP313STW135_2d202612moondocklint6report16escape__md__cell(d.message);
        const sug = _M0FP313STW135_2d202612moondocklint6report16escape__md__cell(d.suggestion);
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$17 = "| ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, loc);
        const _p$18 = " | **";
        _string_builder$3.val = `${_string_builder$3.val}${_p$18}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0MPC16string6String9to__upper(_M0MP313STW135_2d202612moondocklint3ast8Severity5label(d.severity)));
        const _p$19 = "** | `";
        _string_builder$3.val = `${_string_builder$3.val}${_p$19}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, d.rule_id);
        const _p$20 = "` | ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$20}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0MP313STW135_2d202612moondocklint3ast8Category5label(d.category));
        const _p$21 = " | ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$21}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, msg);
        const _p$22 = " | ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$22}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, sug);
        const _p$23 = " |\n";
        _string_builder$3.val = `${_string_builder$3.val}${_p$23}`;
        const _p$24 = _string_builder$3.val;
        buf.val = `${buf.val}${_p$24}`;
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
  }
  const _p$15 = result.graph.stages;
  if (!(_p$15.len === 0)) {
    const _p$16 = "### Multi-Stage Build Graph\n\n```mermaid\n";
    buf.val = `${buf.val}${_p$16}`;
    const _p$17 = _M0FP313STW135_2d202612moondocklint5graph15render__mermaid(result.graph);
    buf.val = `${buf.val}${_p$17}`;
    const _p$18 = "```\n";
    buf.val = `${buf.val}${_p$18}`;
  }
  return buf.val;
}
function _M0FP313STW135_2d202612moondocklint6report29format__unified__diff_2einner(original, fixed, filename) {
  const orig_lines = _M0FP313STW135_2d202612moondocklint6parser12split__lines(original);
  const fix_lines = _M0FP313STW135_2d202612moondocklint6parser12split__lines(fixed);
  const n = orig_lines.len > fix_lines.len ? orig_lines.len : fix_lines.len;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let changed = 0;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "--- a/";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, filename);
  const _p$2 = "\n";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  const _p$3 = _string_builder.val;
  buf.val = `${buf.val}${_p$3}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$4 = "+++ b/";
  _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, filename);
  const _p$5 = "\n";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  const _p$6 = _string_builder$2.val;
  buf.val = `${buf.val}${_p$6}`;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      let a;
      if (i < orig_lines.len) {
        if (i < 0 || i >= orig_lines.len) {
          $panic();
        }
        a = orig_lines.buf[i];
      } else {
        a = "";
      }
      let b;
      if (i < fix_lines.len) {
        if (i < 0 || i >= fix_lines.len) {
          $panic();
        }
        b = fix_lines.buf[i];
      } else {
        b = "";
      }
      if (!(a === b)) {
        changed = changed + 1 | 0;
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$7 = "@@ -";
        _string_builder$3.val = `${_string_builder$3.val}${_p$7}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, i + 1 | 0);
        const _p$8 = ",1 +";
        _string_builder$3.val = `${_string_builder$3.val}${_p$8}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, i + 1 | 0);
        const _p$9 = ",1 @@\n";
        _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
        const _p$10 = _string_builder$3.val;
        buf.val = `${buf.val}${_p$10}`;
        const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$11 = "-";
        _string_builder$4.val = `${_string_builder$4.val}${_p$11}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, a);
        const _p$12 = "\n";
        _string_builder$4.val = `${_string_builder$4.val}${_p$12}`;
        const _p$13 = _string_builder$4.val;
        buf.val = `${buf.val}${_p$13}`;
        const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$14 = "+";
        _string_builder$5.val = `${_string_builder$5.val}${_p$14}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, b);
        const _p$15 = "\n";
        _string_builder$5.val = `${_string_builder$5.val}${_p$15}`;
        const _p$16 = _string_builder$5.val;
        buf.val = `${buf.val}${_p$16}`;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (changed === 0) {
    return "(no safe auto-fixes applicable)\n";
  }
  return buf.val;
}
function _M0FP313STW135_2d202612moondocklint6report19format__rules__json(catalog) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "[";
  buf.val = `${buf.val}${_p}`;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < catalog.len) {
      if (i < 0 || i >= catalog.len) {
        $panic();
      }
      const r = catalog.buf[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      const _bind = r.hadolint_alias;
      let alias_json;
      if (_bind === undefined) {
        alias_json = "null";
      } else {
        const _Some = _bind;
        const _a = _Some;
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "\"";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP313STW135_2d202612moondocklint6report12escape__json(_a));
        const _p$3 = "\"";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        alias_json = _string_builder.val;
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = "\n  {\"id\": \"";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP313STW135_2d202612moondocklint6report12escape__json(r.id));
      const _p$3 = "\", \"title\": \"";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP313STW135_2d202612moondocklint6report12escape__json(r.title));
      const _p$4 = "\", \"severity\": \"";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0MP313STW135_2d202612moondocklint3ast8Severity5label(r.severity));
      const _p$5 = "\", \"category\": \"";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0MP313STW135_2d202612moondocklint3ast8Category5label(r.category));
      const _p$6 = "\", \"fixable\": ";
      _string_builder.val = `${_string_builder.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGbE(_string_builder, r.fixable);
      const _p$7 = ", \"hadolint_alias\": ";
      _string_builder.val = `${_string_builder.val}${_p$7}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, alias_json);
      const _p$8 = ", \"description\": \"";
      _string_builder.val = `${_string_builder.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP313STW135_2d202612moondocklint6report12escape__json(r.description));
      const _p$9 = "\"}";
      _string_builder.val = `${_string_builder.val}${_p$9}`;
      const _p$10 = _string_builder.val;
      buf.val = `${buf.val}${_p$10}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!(catalog.len === 0)) {
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
  }
  const _p$2 = "]\n";
  buf.val = `${buf.val}${_p$2}`;
  return buf.val;
}
function _M0FP213STW135_2d202612moondocklint26lint__with__config_2einner(source, config, source_name) {
  const df = _M0FP313STW135_2d202612moondocklint6parser13parse_2einner(source, source_name);
  const g = _M0FP313STW135_2d202612moondocklint5graph7analyze(df);
  const diags = _M0FP313STW135_2d202612moondocklint5rules5check(df, g, config);
  const _bind = _M0FP313STW135_2d202612moondocklint5rules14compute__score(diags);
  const _score = _bind._0;
  const _grade = _bind._1;
  return new _M0TP313STW135_2d202612moondocklint3ast10LintResult(df, g, diags, _score, _grade);
}
function _M0FP213STW135_2d202612moondocklint12lint_2einner(source, source_name) {
  return _M0FP213STW135_2d202612moondocklint26lint__with__config_2einner(source, _M0MP313STW135_2d202612moondocklint3ast10LintConfig7default(), source_name);
}
function _M0FP213STW135_2d202612moondocklint15autofix_2einner(source, source_name) {
  const df = _M0FP313STW135_2d202612moondocklint6parser13parse_2einner(source, source_name);
  return _M0FP313STW135_2d202612moondocklint5rules7autofix(df);
}
function _M0FP213STW135_2d202612moondocklint22analyze__graph_2einner(source, source_name) {
  return _M0FP313STW135_2d202612moondocklint5graph7analyze(_M0FP313STW135_2d202612moondocklint6parser13parse_2einner(source, source_name));
}
function _M0FP213STW135_2d202612moondocklint20render__dag__mermaid(graph) {
  return _M0FP313STW135_2d202612moondocklint5graph15render__mermaid(graph);
}
function _M0FP213STW135_2d202612moondocklint16render__dag__svg(graph) {
  return _M0FP313STW135_2d202612moondocklint5graph11render__svg(graph);
}
function _M0FP213STW135_2d202612moondocklint12format__json(result) {
  return _M0FP313STW135_2d202612moondocklint6report12format__json(result);
}
function _M0FP213STW135_2d202612moondocklint13format__sarif(result) {
  return _M0FP313STW135_2d202612moondocklint6report13format__sarif(result);
}
function _M0FP213STW135_2d202612moondocklint16format__markdown(result) {
  return _M0FP313STW135_2d202612moondocklint6report16format__markdown(result);
}
function _M0FP213STW135_2d202612moondocklint29format__unified__diff_2einner(original, fixed, filename) {
  return _M0FP313STW135_2d202612moondocklint6report29format__unified__diff_2einner(original, fixed, filename);
}
function _M0FP213STW135_2d202612moondocklint19format__rules__json() {
  return _M0FP313STW135_2d202612moondocklint6report19format__rules__json(_M0FP313STW135_2d202612moondocklint5rules10all__rules());
}
function _M0FP213STW135_2d202612moondocklint16demo__dockerfile(name) {
  const _bind = _M0MPC16string6String9to__lower(name);
  switch (_bind) {
    case "python": {
      return { _0: "examples/bad_python.Dockerfile", _1: _M0FP213STW135_2d202612moondocklint16demo__dockerfileN3srcS2631 };
    }
    case "multistage": {
      return { _0: "examples/bad_multistage.Dockerfile", _1: _M0FP213STW135_2d202612moondocklint16demo__dockerfileN3srcS2632 };
    }
    case "good": {
      return { _0: "examples/good_go.Dockerfile", _1: _M0FP213STW135_2d202612moondocklint16demo__dockerfileN3srcS2633 };
    }
    default: {
      return { _0: "examples/bad_node.Dockerfile", _1: _M0FP213STW135_2d202612moondocklint16demo__dockerfileN3srcS2634 };
    }
  }
}
function _M0FP413STW135_2d202612moondocklint3web6bridge10lint__json(source, filename) {
  const name = filename === "" ? "Dockerfile" : filename;
  return _M0FP213STW135_2d202612moondocklint12format__json(_M0FP213STW135_2d202612moondocklint12lint_2einner(source, name));
}
function _M0FP413STW135_2d202612moondocklint3web6bridge11lint__sarif(source, filename) {
  const name = filename === "" ? "Dockerfile" : filename;
  return _M0FP213STW135_2d202612moondocklint13format__sarif(_M0FP213STW135_2d202612moondocklint12lint_2einner(source, name));
}
function _M0FP413STW135_2d202612moondocklint3web6bridge14lint__markdown(source, filename) {
  const name = filename === "" ? "Dockerfile" : filename;
  return _M0FP213STW135_2d202612moondocklint16format__markdown(_M0FP213STW135_2d202612moondocklint12lint_2einner(source, name));
}
function _M0FP413STW135_2d202612moondocklint3web6bridge16render__dag__svg(source) {
  return _M0FP213STW135_2d202612moondocklint16render__dag__svg(_M0FP213STW135_2d202612moondocklint22analyze__graph_2einner(source, "Dockerfile"));
}
function _M0FP413STW135_2d202612moondocklint3web6bridge20render__dag__mermaid(source) {
  return _M0FP213STW135_2d202612moondocklint20render__dag__mermaid(_M0FP213STW135_2d202612moondocklint22analyze__graph_2einner(source, "Dockerfile"));
}
function _M0FP413STW135_2d202612moondocklint3web6bridge15autofix__source(source) {
  return _M0FP213STW135_2d202612moondocklint15autofix_2einner(source, "Dockerfile").fixed_source;
}
function _M0FP413STW135_2d202612moondocklint3web6bridge13autofix__diff(source, filename) {
  const name = filename === "" ? "Dockerfile" : filename;
  const fix = _M0FP213STW135_2d202612moondocklint15autofix_2einner(source, name);
  return _M0FP213STW135_2d202612moondocklint29format__unified__diff_2einner(source, fix.fixed_source, name);
}
function _M0FP413STW135_2d202612moondocklint3web6bridge17list__rules__json() {
  return _M0FP213STW135_2d202612moondocklint19format__rules__json();
}
function _M0FP413STW135_2d202612moondocklint3web6bridge9get__demo(name) {
  const _bind = _M0FP213STW135_2d202612moondocklint16demo__dockerfile(name);
  return _bind._1;
}
export { _M0FP413STW135_2d202612moondocklint3web6bridge10lint__json as lint_json, _M0FP413STW135_2d202612moondocklint3web6bridge11lint__sarif as lint_sarif, _M0FP413STW135_2d202612moondocklint3web6bridge14lint__markdown as lint_markdown, _M0FP413STW135_2d202612moondocklint3web6bridge16render__dag__svg as render_dag_svg, _M0FP413STW135_2d202612moondocklint3web6bridge20render__dag__mermaid as render_dag_mermaid, _M0FP413STW135_2d202612moondocklint3web6bridge15autofix__source as autofix_source, _M0FP413STW135_2d202612moondocklint3web6bridge13autofix__diff as autofix_diff, _M0FP413STW135_2d202612moondocklint3web6bridge17list__rules__json as list_rules_json, _M0FP413STW135_2d202612moondocklint3web6bridge9get__demo as get_demo }
