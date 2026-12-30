///|
/// A single parsed `.dockerignore` pattern rule.
#derive(Eq, Debug)
pub(all) struct DockerignoreRule {
  pattern : String
  negated : Bool
  line : Int32
}

///|
/// Parsed `.dockerignore` file supporting `#` comments, `!` negation, and `*`/`?`/`**` globs.
#derive(Eq, Debug)
pub(all) struct DockerignoreFile {
  rules : Array[DockerignoreRule]
}

///|
/// Normalize a relative path or `.dockerignore` pattern (convert `\` -> `/`, strip leading `./` and `/`, strip trailing `/`).
fn normalize_ignore_path(raw : String) -> String {
  let replaced = StringBuilder()
  for c in raw {
    if c == '\\' {
      replaced.write_char('/')
    } else {
      replaced.write_char(c)
    }
  }
  let mut s = trim_ws(replaced.to_string())
  while s.has_prefix("./") {
    let chars = s.to_array()
    s = chars_slice_to_string(chars, 2, chars.length())
  }
  while s.has_prefix("/") {
    let chars = s.to_array()
    s = chars_slice_to_string(chars, 1, chars.length())
  }
  while s.length() > 1 && s.has_suffix("/") {
    let chars = s.to_array()
    s = chars_slice_to_string(chars, 0, chars.length() - 1)
  }
  s
}

///|
/// Parse a `.dockerignore` text into an ordered list of rules.
pub fn parse_dockerignore(content : String) -> DockerignoreFile {
  let lines = split_lines(content)
  let rules : Array[DockerignoreRule] = []
  for i = 0; i < lines.length(); i = i + 1 {
    let trimmed = trim_ws(lines[i])
    if trimmed == "" || trimmed.has_prefix("#") {
      continue
    }
    let (negated, rest) = if trimmed.has_prefix("!") {
      let chars = trimmed.to_array()
      (true, chars_slice_to_string(chars, 1, chars.length()))
    } else {
      (false, trimmed)
    }
    let pat = normalize_ignore_path(rest)
    if pat != "" {
      rules.push({ pattern: pat, negated, line: i + 1, })
    }
  }
  { rules, }
}

///|
/// Split a normalized path into non-empty `/` segments.
fn split_path_segments(path : String) -> Array[String] {
  let out : Array[String] = []
  let buf = StringBuilder()
  for c in path {
    if c == '/' {
      let s = buf.to_string()
      if s != "" {
        out.push(s)
      }
      buf.reset()
    } else {
      buf.write_char(c)
    }
  }
  let last = buf.to_string()
  if last != "" {
    out.push(last)
  }
  out
}

///|
/// Match a single path segment against a glob containing `*` and `?`.
fn glob_match_segment(pat : String, text : String) -> Bool {
  let p = pat.to_array()
  let t = text.to_array()
  let pn = p.length()
  let tn = t.length()
  let mut pi = 0
  let mut ti = 0
  let mut star_p = -1
  let mut star_t = 0
  while ti < tn {
    if pi < pn && (p[pi] == '?' || p[pi] == t[ti]) {
      pi = pi + 1
      ti = ti + 1
    } else if pi < pn && p[pi] == '*' {
      star_p = pi
      star_t = ti
      pi = pi + 1
    } else if star_p >= 0 {
      pi = star_p + 1
      star_t = star_t + 1
      ti = star_t
    } else {
      return false
    }
  }
  while pi < pn && p[pi] == '*' {
    pi = pi + 1
  }
  pi == pn
}

///|
/// Match path segments against pattern segments supporting `**` multi-directory wildcards.
fn match_segments(
  pat_segs : Array[String],
  pi : Int32,
  path_segs : Array[String],
  ti : Int32,
) -> Bool {
  let pn = pat_segs.length()
  let tn = path_segs.length()
  if pi == pn {
    return ti == tn
  }
  if pat_segs[pi] == "**" {
    // Collapse consecutive `**`
    let mut next_pi = pi + 1
    while next_pi < pn && pat_segs[next_pi] == "**" {
      next_pi = next_pi + 1
    }
    if next_pi == pn {
      return true
    }
    for k = ti; k <= tn; k = k + 1 {
      if match_segments(pat_segs, next_pi, path_segs, k) {
        return true
      }
    }
    return false
  }
  if ti < tn && glob_match_segment(pat_segs[pi], path_segs[ti]) {
    return match_segments(pat_segs, pi + 1, path_segs, ti + 1)
  }
  false
}

///|
/// Check whether a single `.dockerignore` pattern matches a relative path (or any parent directory of it).
fn dockerignore_rule_matches(pattern : String, path : String) -> Bool {
  if pattern == "*" || pattern == "**" {
    return true
  }
  let pat_segs = split_path_segments(pattern)
  let path_segs = split_path_segments(path)
  if pat_segs.is_empty() || path_segs.is_empty() {
    return false
  }
  // Exact full path match
  if match_segments(pat_segs, 0, path_segs, 0) {
    return true
  }
  // Directory prefix match (e.g., `.git` matches `.git/config`)
  let prefix : Array[String] = []
  for i = 0; i + 1 < path_segs.length(); i = i + 1 {
    prefix.push(path_segs[i])
    if match_segments(pat_segs, 0, prefix, 0) {
      return true
    }
  }
  false
}

///|
/// Evaluate whether `path` (e.g., `.git`, `.env`, `node_modules/pkg`) is ignored by this `.dockerignore`.
pub fn DockerignoreFile::is_ignored(
  self : DockerignoreFile,
  path : String,
) -> Bool {
  let norm = normalize_ignore_path(path)
  if norm == "" {
    return false
  }
  let mut ignored = false
  for rule in self.rules {
    if dockerignore_rule_matches(rule.pattern, norm) {
      ignored = !rule.negated
    }
  }
  ignored
}
