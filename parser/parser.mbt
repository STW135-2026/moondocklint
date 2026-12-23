///|
/// Split text into lines normalizing CRLF and CR to LF.
pub fn split_lines(input : String) -> Array[String] {
  let chars = input.to_array()
  let lines : Array[String] = []
  let buf = StringBuilder()
  let mut i = 0
  let n = chars.length()
  while i < n {
    let c = chars[i]
    if c == '\r' {
      lines.push(buf.to_string())
      buf.reset()
      if i + 1 < n && chars[i + 1] == '\n' {
        i = i + 2
      } else {
        i = i + 1
      }
    } else if c == '\n' {
      lines.push(buf.to_string())
      buf.reset()
      i = i + 1
    } else {
      buf.write_char(c)
      i = i + 1
    }
  }
  lines.push(buf.to_string())
  lines
}

///|
/// Trim leading and trailing ASCII whitespace (` `, `\t`, `\r`, `\n`).
pub fn trim_ws(s : String) -> String {
  let chars = s.to_array()
  let mut start = 0
  let mut end = chars.length()
  while start < end && is_ws(chars[start]) {
    start = start + 1
  }
  while end > start && is_ws(chars[end - 1]) {
    end = end - 1
  }
  chars_slice_to_string(chars, start, end)
}

///|
/// Trim trailing ASCII whitespace only.
fn trim_right_ws(s : String) -> String {
  let chars = s.to_array()
  let mut end = chars.length()
  while end > 0 && is_ws(chars[end - 1]) {
    end = end - 1
  }
  chars_slice_to_string(chars, 0, end)
}

///|
/// Check whether a character is ASCII whitespace.
fn is_ws(c : Char) -> Bool {
  c == ' ' || c == '\t' || c == '\r' || c == '\n'
}

///|
/// Build a string from a char array slice `[start, end)`.
fn chars_slice_to_string(
  chars : Array[Char],
  start : Int32,
  end : Int32,
) -> String {
  let buf = StringBuilder()
  let mut i = start
  while i < end {
    buf.write_char(chars[i])
    i = i + 1
  }
  buf.to_string()
}

///|
/// Split a string by whitespace while respecting single/double quotes and backslash escapes.
pub fn split_shell_tokens(s : String) -> Array[String] {
  let chars = s.to_array()
  let n = chars.length()
  let tokens : Array[String] = []
  let buf = StringBuilder()
  let mut in_token = false
  let mut quote : Char? = None
  let mut i = 0
  while i < n {
    let c = chars[i]
    match quote {
      Some(q) =>
        if c == '\\' && q == '"' && i + 1 < n {
          buf.write_char(chars[i + 1])
          i = i + 2
        } else if c == q {
          quote = None
          i = i + 1
        } else {
          buf.write_char(c)
          i = i + 1
        }
      None =>
        if is_ws(c) {
          if in_token {
            tokens.push(buf.to_string())
            buf.reset()
            in_token = false
          }
          i = i + 1
        } else if c == '"' || c == '\'' {
          quote = Some(c)
          in_token = true
          i = i + 1
        } else if c == '\\' && i + 1 < n {
          buf.write_char(chars[i + 1])
          in_token = true
          i = i + 2
        } else {
          buf.write_char(c)
          in_token = true
          i = i + 1
        }
    }
  }
  if in_token {
    tokens.push(buf.to_string())
  }
  tokens
}

///|
/// Parse a JSON string array exec form like `["node", "server.js"]`.
/// Returns `None` if the input is not a valid JSON string array.
pub fn parse_exec_array(raw : String) -> Array[String]? {
  let s = trim_ws(raw)
  let chars = s.to_array()
  let n = chars.length()
  if n < 2 || chars[0] != '[' || chars[n - 1] != ']' {
    return None
  }
  let result : Array[String] = []
  let mut i = 1
  let end = n - 1
  while i < end && is_ws(chars[i]) {
    i = i + 1
  }
  if i == end {
    return Some(result)
  }
  while i < end {
    while i < end && is_ws(chars[i]) {
      i = i + 1
    }
    if i >= end || chars[i] != '"' {
      return None
    }
    i = i + 1
    let buf = StringBuilder()
    let mut closed = false
    while i < end {
      let c = chars[i]
      if c == '\\' {
        if i + 1 >= end {
          return None
        }
        let next = chars[i + 1]
        match next {
          '"' => buf.write_char('"')
          '\\' => buf.write_char('\\')
          '/' => buf.write_char('/')
          'n' => buf.write_char('\n')
          'r' => buf.write_char('\r')
          't' => buf.write_char('\t')
          _ => {
            buf.write_char('\\')
            buf.write_char(next)
          }
        }
        i = i + 2
      } else if c == '"' {
        closed = true
        i = i + 1
        break
      } else {
        buf.write_char(c)
        i = i + 1
      }
    }
    if !closed {
      return None
    }
    result.push(buf.to_string())
    while i < end && is_ws(chars[i]) {
      i = i + 1
    }
    if i < end {
      if chars[i] == ',' {
        i = i + 1
        while i < end && is_ws(chars[i]) {
          i = i + 1
        }
        if i >= end {
          return None
        }
      } else {
        return None
      }
    }
  }
  Some(result)
}

///|
/// Parse either Exec form or Shell form.
fn parse_command_form(raw : String) -> @ast.CommandForm {
  match parse_exec_array(raw) {
    Some(arr) => @ast.CommandForm::Exec(arr)
    None => @ast.CommandForm::Shell(trim_ws(raw))
  }
}

///|
/// Parse leading `--flag` or `--flag=value` options from a raw argument string,
/// returning `(flags, remaining_raw_string)`.
fn split_leading_flags(raw : String) -> (Array[String], String) {
  let chars = raw.to_array()
  let n = chars.length()
  let flags : Array[String] = []
  let mut i = 0
  while i < n {
    while i < n && is_ws(chars[i]) {
      i = i + 1
    }
    if i + 1 < n && chars[i] == '-' && chars[i + 1] == '-' {
      let start = i
      let mut quote : Char? = None
      while i < n {
        let c = chars[i]
        match quote {
          Some(q) => {
            if c == q {
              quote = None
            }
            i = i + 1
          }
          None =>
            if is_ws(c) {
              break
            } else if c == '"' || c == '\'' {
              quote = Some(c)
              i = i + 1
            } else {
              i = i + 1
            }
        }
      }
      let flag = chars_slice_to_string(chars, start, i)
      if flag == "--" {
        break
      }
      flags.push(flag)
    } else {
      break
    }
  }
  while i < n && is_ws(chars[i]) {
    i = i + 1
  }
  (flags, chars_slice_to_string(chars, i, n))
}

///|
/// Split raw instruction line into `(raw_keyword, raw_args)`.
fn split_keyword_and_args(text : String) -> (String, String) {
  let trimmed = trim_ws(text)
  let chars = trimmed.to_array()
  let n = chars.length()
  let mut i = 0
  while i < n && !is_ws(chars[i]) {
    i = i + 1
  }
  let kw = chars_slice_to_string(chars, 0, i)
  while i < n && is_ws(chars[i]) {
    i = i + 1
  }
  let args = chars_slice_to_string(chars, i, n)
  (kw, args)
}

///|
/// Check if a comment line is a parser directive (`# syntax=...` or `# escape=...`).
fn parse_directive(line : String, line_num : Int32) -> @ast.Directive? {
  let trimmed = trim_ws(line)
  if !trimmed.has_prefix("#") {
    return None
  }
  let chars = trimmed.to_array()
  let rest = trim_ws(chars_slice_to_string(chars, 1, chars.length()))
  let rest_chars = rest.to_array()
  let mut eq_idx = -1
  for i = 0; i < rest_chars.length(); i = i + 1 {
    if rest_chars[i] == '=' {
      eq_idx = i
      break
    }
  }
  if eq_idx <= 0 {
    return None
  }
  let name = trim_ws(chars_slice_to_string(rest_chars, 0, eq_idx)).to_lower()
  let value = trim_ws(
    chars_slice_to_string(rest_chars, eq_idx + 1, rest_chars.length()),
  )
  if name == "syntax" || name == "escape" || name == "check" {
    Some({ name, value, line: line_num, })
  } else {
    None
  }
}

///|
/// Parse inline ignore comment such as:
/// `# moondocklint ignore=MDL008,MDL012` or `# hadolint ignore=DL3007`
fn parse_ignore_comment(line : String) -> Array[String] {
  let trimmed = trim_ws(line)
  if !trimmed.has_prefix("#") {
    return []
  }
  let chars = trimmed.to_array()
  let body = trim_ws(chars_slice_to_string(chars, 1, chars.length()))
  let lower = body.to_lower()
  let prefix_len = if lower.has_prefix("moondocklint ignore=") {
    20
  } else if lower.has_prefix("moondocklint: ignore=") {
    21
  } else if lower.has_prefix("hadolint ignore=") {
    16
  } else {
    -1
  }
  if prefix_len < 0 {
    return []
  }
  let body_chars = body.to_array()
  let rules_part = chars_slice_to_string(
    body_chars,
    prefix_len,
    body_chars.length(),
  )
  let rules : Array[String] = []
  let cur = StringBuilder()
  for c in rules_part {
    if c == ',' || is_ws(c) {
      let token = trim_ws(cur.to_string()).to_upper()
      if token != "" {
        rules.push(token)
      }
      cur.reset()
    } else {
      cur.write_char(c)
    }
  }
  let last = trim_ws(cur.to_string()).to_upper()
  if last != "" {
    rules.push(last)
  }
  rules
}

///|
/// Check whether a character can start a valid BuildKit heredoc delimiter.
fn is_heredoc_ident_start(c : Char) -> Bool {
  (c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z') || c == '_'
}

///|
/// Detect one or more heredoc markers like `<<EOF`, `<<-EOF`, `<<"EOF"`, `<<'EOF'` in a line.
/// Returns all closing delimiter tokens in order of appearance.
fn detect_heredoc_delimiters(line : String) -> Array[String] {
  let chars = line.to_array()
  let n = chars.length()
  let delims : Array[String] = []
  let mut i = 0
  let mut quote : Char? = None
  while i + 1 < n {
    let c = chars[i]
    match quote {
      Some(q) => {
        if c == q {
          quote = None
        }
        i = i + 1
      }
      None =>
        if c == '"' || c == '\'' {
          quote = Some(c)
          i = i + 1
        } else if c == '<' && chars[i + 1] == '<' {
          let mut j = i + 2
          if j < n && chars[j] == '-' {
            j = j + 1
          }
          if j >= n || chars[j] == '<' {
            // `<<<` is bash here-string, not heredoc
            i = j + 1
            continue
          }
          let mut delim_quote : Char? = None
          if j < n && (chars[j] == '"' || chars[j] == '\'') {
            delim_quote = Some(chars[j])
            j = j + 1
          }
          let buf = StringBuilder()
          while j < n {
            let dc = chars[j]
            match delim_quote {
              Some(dq) =>
                if dc == dq {
                  j = j + 1
                  break
                } else {
                  buf.write_char(dc)
                  j = j + 1
                }
              None =>
                if is_ws(dc) || dc == ';' || dc == '&' || dc == '|' || dc == ')' {
                  break
                } else {
                  buf.write_char(dc)
                  j = j + 1
                }
            }
          }
          let delim = buf.to_string()
          let dchars = delim.to_array()
          if !dchars.is_empty() && is_heredoc_ident_start(dchars[0]) {
            delims.push(delim)
          }
          i = j
        } else {
          i = i + 1
        }
    }
  }
  delims
}

///|
/// Check if a line ends with an unescaped continuation character (ignoring trailing spaces).
fn ends_with_continuation(line : String, escape_char : Char) -> (Bool, String) {
  let trimmed_right = trim_right_ws(line)
  let chars = trimmed_right.to_array()
  let n = chars.length()
  if n == 0 || chars[n - 1] != escape_char {
    return (false, line)
  }
  // Count consecutive trailing escape characters to ensure it isn't escaped itself
  let mut count = 0
  let mut i = n - 1
  while i >= 0 && chars[i] == escape_char {
    count = count + 1
    if i == 0 {
      break
    }
    i = i - 1
  }
  if count % 2 == 1 {
    (true, chars_slice_to_string(chars, 0, n - 1))
  } else {
    (false, line)
  }
}

///|
/// Parse an image reference into `(image, tag, digest)`, carefully handling
/// registry ports like `localhost:5000/org/app:1.0@sha256:abcd`.
pub fn parse_image_ref(raw_ref : String) -> (String, String?, String?) {
  let chars = raw_ref.to_array()
  let n = chars.length()
  let mut at_idx = -1
  for i = 0; i < n; i = i + 1 {
    if chars[i] == '@' {
      at_idx = i
      break
    }
  }
  let (before_at, digest) = if at_idx >= 0 {
    (
      chars_slice_to_string(chars, 0, at_idx),
      Some(chars_slice_to_string(chars, at_idx + 1, n)),
    )
  } else {
    (raw_ref, None)
  }
  let bchars = before_at.to_array()
  let bn = bchars.length()
  let mut last_slash = -1
  let mut last_colon = -1
  for i = 0; i < bn; i = i + 1 {
    if bchars[i] == '/' {
      last_slash = i
    } else if bchars[i] == ':' {
      last_colon = i
    }
  }
  if last_colon > last_slash {
    let img = chars_slice_to_string(bchars, 0, last_colon)
    let tag = chars_slice_to_string(bchars, last_colon + 1, bn)
    (img, Some(tag), digest)
  } else {
    (before_at, None, digest)
  }
}

///|
/// Parse `FROM [--platform=...] image[:tag][@digest] [AS alias]`.
fn parse_from(raw_args : String) -> @ast.FromSpec {
  let (flags, rest) = split_leading_flags(raw_args)
  let mut platform : String? = None
  for f in flags {
    if f.has_prefix("--platform=") {
      let fc = f.to_array()
      platform = Some(chars_slice_to_string(fc, 11, fc.length()))
    }
  }
  let tokens = split_shell_tokens(rest)
  let image_raw = if tokens.length() > 0 { tokens[0] } else { "" }
  let mut alias_name : String? = None
  if tokens.length() >= 3 && tokens[1].to_upper() == "AS" {
    alias_name = Some(tokens[2])
  }
  let (image, tag, digest) = parse_image_ref(image_raw)
  { platform, image, tag, digest, alias_name, }
}

///|
/// Parse `COPY` or `ADD` arguments including flags, exec array, or heredoc.
fn parse_copy_or_add(raw_args : String, is_heredoc : Bool) -> @ast.CopySpec {
  let (flags, rest) = split_leading_flags(raw_args)
  let mut from_stage : String? = None
  let mut chown : String? = None
  let mut chmod : String? = None
  let mut link = false
  for f in flags {
    if f.has_prefix("--from=") {
      let fc = f.to_array()
      from_stage = Some(chars_slice_to_string(fc, 7, fc.length()))
    } else if f.has_prefix("--chown=") {
      let fc = f.to_array()
      chown = Some(chars_slice_to_string(fc, 8, fc.length()))
    } else if f.has_prefix("--chmod=") {
      let fc = f.to_array()
      chmod = Some(chars_slice_to_string(fc, 8, fc.length()))
    } else if f == "--link" || f == "--link=true" {
      link = true
    }
  }
  // If heredoc, extract only first line for sources & dest
  let header = if is_heredoc {
    let lines = split_lines(rest)
    if lines.length() > 0 {
      lines[0]
    } else {
      rest
    }
  } else {
    rest
  }
  let items = match parse_exec_array(header) {
    Some(arr) => arr
    None => split_shell_tokens(header)
  }
  let sources : Array[String] = []
  let dest = if items.length() >= 2 {
    for i = 0; i < items.length() - 1; i = i + 1 {
      sources.push(items[i])
    }
    items[items.length() - 1]
  } else if items.length() == 1 {
    items[0]
  } else {
    ""
  }
  { from_stage, chown, chmod, link, sources, dest, is_heredoc, }
}

///|
/// Find index of `=` outside quotes in a token, or -1.
fn find_eq_index(s : String) -> Int32 {
  let chars = s.to_array()
  for i = 0; i < chars.length(); i = i + 1 {
    if chars[i] == '=' {
      return i
    }
  }
  -1
}

///|
/// Parse `ENV` key-value pairs and detect legacy `ENV key value` syntax.
fn parse_env(raw_args : String) -> (Array[@ast.KeyValue], Bool) {
  let trimmed = trim_ws(raw_args)
  if trimmed == "" {
    return ([], false)
  }
  // Check first token to see if it uses `key=value` modern form or legacy `key value` form
  let chars = trimmed.to_array()
  let n = chars.length()
  let mut i = 0
  let mut saw_eq = false
  while i < n && !is_ws(chars[i]) {
    if chars[i] == '=' {
      saw_eq = true
      break
    }
    i = i + 1
  }
  if !saw_eq {
    // Legacy `ENV KEY value with spaces`
    let key = chars_slice_to_string(chars, 0, i)
    while i < n && is_ws(chars[i]) {
      i = i + 1
    }
    let val = chars_slice_to_string(chars, i, n)
    return ([{ key, value: Some(val), }], true)
  }
  let kvs = parse_kv_pairs(trimmed)
  (kvs, false)
}

///|
/// Parse space-separated `KEY=VALUE` pairs (respecting quotes) or bare `KEY` items.
fn parse_kv_pairs(raw : String) -> Array[@ast.KeyValue] {
  let tokens = split_shell_tokens(raw)
  let pairs : Array[@ast.KeyValue] = []
  for tok in tokens {
    let eq = find_eq_index(tok)
    if eq >= 0 {
      let tc = tok.to_array()
      let key = chars_slice_to_string(tc, 0, eq)
      let val = chars_slice_to_string(tc, eq + 1, tc.length())
      pairs.push({ key, value: Some(val), })
    } else if tok != "" {
      pairs.push({ key: tok, value: None, })
    }
  }
  pairs
}

///|
/// Parse `HEALTHCHECK` instruction.
fn parse_healthcheck(raw_args : String) -> @ast.HealthcheckSpec {
  let trimmed = trim_ws(raw_args)
  if trimmed.to_upper() == "NONE" {
    return @ast.HealthcheckSpec::NoneCheck
  }
  let (flags, rest) = split_leading_flags(trimmed)
  let (kw, cmd_rest) = split_keyword_and_args(rest)
  if kw.to_upper() == "CMD" {
    @ast.HealthcheckSpec::Cmd(flags, parse_command_form(cmd_rest))
  } else {
    @ast.HealthcheckSpec::Cmd(flags, parse_command_form(rest))
  }
}

///|
/// Parse a Dockerfile string into a typed `@ast.Dockerfile` AST.
pub fn parse(
  source : String,
  source_name~ : String = "Dockerfile",
) -> @ast.Dockerfile {
  let lines = split_lines(source)
  let n = lines.length()
  let mut escape_char = '\\'
  let directives : Array[@ast.Directive] = []
  let instructions : Array[@ast.Instruction] = []
  let parse_warnings : Array[@ast.Diagnostic] = []
  let mut in_directives = true
  let mut pending_ignores : Array[String] = []
  let mut i = 0
  while i < n {
    let line_num = i + 1
    let raw_line = lines[i]
    let trimmed = trim_ws(raw_line)
    if trimmed == "" {
      // Blank line resets pending inline ignores (ignores apply to immediate next instruction)
      pending_ignores = []
      i = i + 1
      continue
    }
    if trimmed.has_prefix("#") {
      if in_directives {
        match parse_directive(trimmed, line_num) {
          Some(dir) => {
            directives.push(dir)
            if dir.name == "escape" {
              let vc = dir.value.to_array()
              if vc.length() == 1 && (vc[0] == '\\' || vc[0] == '`') {
                escape_char = vc[0]
              } else {
                parse_warnings.push({
                  rule_id: "MDL000",
                  severity: @ast.Severity::Error,
                  category: @ast.Category::Reliability,
                  span: @ast.Span::single(line_num),
                  message: "Invalid `# escape` directive value `\{dir.value}` (must be `\\` or `` ` ``).",
                  suggestion: "Use `# escape=\\` or `# escape=`` at the top of the Dockerfile.",
                  fixable: false,
                })
              }
            }
            i = i + 1
            continue
          }
          None => in_directives = false
        }
      }
      let ignores = parse_ignore_comment(trimmed)
      for r in ignores {
        pending_ignores.push(r)
      }
      i = i + 1
      continue
    }
    in_directives = false
    let start_line = line_num
    let mut end_line = line_num
    let raw_buf = StringBuilder()
    let logical_buf = StringBuilder()
    let mut is_heredoc = false
    // Collect continuation lines
    let cur_line = raw_line
    raw_buf.write_string(cur_line)
    let (cont0, stripped0) = ends_with_continuation(cur_line, escape_char)
    if cont0 {
      logical_buf.write_string(stripped0)
      i = i + 1
      while i < n {
        let next_line = lines[i]
        let next_trim = trim_ws(next_line)
        raw_buf.write_char('\n')
        raw_buf.write_string(next_line)
        end_line = i + 1
        // Skip comment lines inside line continuations
        if next_trim.has_prefix("#") {
          i = i + 1
          continue
        }
        let (cont_next, stripped_next) = ends_with_continuation(
          next_line, escape_char,
        )
        if cont_next {
          logical_buf.write_char(' ')
          logical_buf.write_string(trim_ws(stripped_next))
          i = i + 1
        } else {
          logical_buf.write_char(' ')
          logical_buf.write_string(trim_ws(next_line))
          i = i + 1
          break
        }
      }
    } else {
      logical_buf.write_string(cur_line)
      i = i + 1
    }
    // Check for BuildKit heredoc body (single or multiple) on RUN / COPY
    let logical_header = logical_buf.to_string()
    let (raw_kw_preview, _) = split_keyword_and_args(logical_header)
    let kw_preview = raw_kw_preview.to_upper()
    if kw_preview == "RUN" || kw_preview == "COPY" {
      let delims = detect_heredoc_delimiters(logical_header)
      if !delims.is_empty() {
        is_heredoc = true
        for delim in delims {
          let mut closed = false
          while i < n {
            let hline = lines[i]
            raw_buf.write_char('\n')
            raw_buf.write_string(hline)
            logical_buf.write_char('\n')
            logical_buf.write_string(hline)
            end_line = i + 1
            i = i + 1
            if trim_ws(hline) == delim {
              closed = true
              break
            }
          }
          if !closed {
            parse_warnings.push({
              rule_id: "MDL000",
              severity: @ast.Severity::Error,
              category: @ast.Category::Reliability,
              span: @ast.Span::range(start_line, end_line),
              message: "Unterminated BuildKit heredoc: missing closing delimiter `\{delim}`.",
              suggestion: "Add a line containing only `\{delim}` to terminate the heredoc block.",
              fixable: false,
            })
          }
        }
      }
    }
    let full_logical = logical_buf.to_string()
    let raw_text = raw_buf.to_string()
    let (raw_keyword, raw_args) = split_keyword_and_args(full_logical)
    let keyword = raw_keyword.to_upper()
    let span = @ast.Span::range(start_line, end_line)
    let kind : @ast.InstructionKind = match keyword {
      "FROM" => @ast.InstructionKind::From(parse_from(raw_args))
      "RUN" => {
        let (flags, cmd_raw) = split_leading_flags(raw_args)
        @ast.InstructionKind::Run(flags, parse_command_form(cmd_raw))
      }
      "COPY" =>
        @ast.InstructionKind::Copy(parse_copy_or_add(raw_args, is_heredoc))
      "ADD" =>
        @ast.InstructionKind::Add(parse_copy_or_add(raw_args, is_heredoc))
      "ENV" => {
        let (kvs, is_legacy) = parse_env(raw_args)
        @ast.InstructionKind::Env(kvs, is_legacy)
      }
      "ARG" => @ast.InstructionKind::Arg(parse_kv_pairs(raw_args))
      "WORKDIR" => @ast.InstructionKind::Workdir(trim_ws(raw_args))
      "USER" => @ast.InstructionKind::User(trim_ws(raw_args))
      "EXPOSE" => @ast.InstructionKind::Expose(split_shell_tokens(raw_args))
      "LABEL" => @ast.InstructionKind::Label(parse_kv_pairs(raw_args))
      "CMD" => @ast.InstructionKind::Cmd(parse_command_form(raw_args))
      "ENTRYPOINT" =>
        @ast.InstructionKind::Entrypoint(parse_command_form(raw_args))
      "VOLUME" => {
        let vols = match parse_exec_array(raw_args) {
          Some(arr) => arr
          None => split_shell_tokens(raw_args)
        }
        @ast.InstructionKind::Volume(vols)
      }
      "SHELL" => {
        let sh = match parse_exec_array(raw_args) {
          Some(arr) => arr
          None => split_shell_tokens(raw_args)
        }
        @ast.InstructionKind::Shell(sh)
      }
      "HEALTHCHECK" =>
        @ast.InstructionKind::Healthcheck(parse_healthcheck(raw_args))
      "STOPSIGNAL" => @ast.InstructionKind::StopSignal(trim_ws(raw_args))
      "ONBUILD" => @ast.InstructionKind::Onbuild(trim_ws(raw_args))
      "MAINTAINER" => @ast.InstructionKind::Maintainer(trim_ws(raw_args))
      _ => {
        parse_warnings.push({
          rule_id: "MDL000",
          severity: @ast.Severity::Error,
          category: @ast.Category::Reliability,
          span,
          message: "Unknown Dockerfile instruction `\{raw_keyword}`.",
          suggestion: "Check instruction spelling; valid instructions include FROM, RUN, COPY, ENV, WORKDIR, USER, CMD, ENTRYPOINT.",
          fixable: false,
        })
        @ast.InstructionKind::Unknown(raw_keyword, raw_args)
      }
    }
    let ignored_rules = pending_ignores
    pending_ignores = []
    instructions.push({
      keyword,
      raw_keyword,
      raw_args,
      raw_text,
      kind,
      span,
      ignored_rules,
    })
  }
  { source_name, escape_char, directives, instructions, lines, parse_warnings, }
}
