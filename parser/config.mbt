///|
priv enum JsonVal {
  JNull
  JBool(Bool)
  JStr(String)
  JArr(Array[JsonVal])
  JObj(Array[(String, JsonVal)])
}

///|
priv struct JsonCursor {
  chars : Array[Char]
  mut pos : Int32
}

///|
fn JsonCursor::skip_ws(self : JsonCursor) -> Unit {
  while self.pos < self.chars.length() && is_ws(self.chars[self.pos]) {
    self.pos = self.pos + 1
  }
}

///|
fn JsonCursor::peek(self : JsonCursor) -> Char? {
  if self.pos < self.chars.length() {
    Some(self.chars[self.pos])
  } else {
    None
  }
}

///|
fn JsonCursor::parse_string(self : JsonCursor) -> Result[String, String] {
  self.skip_ws()
  match self.peek() {
    Some('"') => self.pos = self.pos + 1
    _ => return Err("expected JSON string starting with `\"`")
  }
  let buf = StringBuilder()
  while self.pos < self.chars.length() {
    let c = self.chars[self.pos]
    self.pos = self.pos + 1
    if c == '"' {
      return Ok(buf.to_string())
    }
    if c == '\\' {
      if self.pos >= self.chars.length() {
        return Err("unterminated escape sequence in JSON string")
      }
      let esc = self.chars[self.pos]
      self.pos = self.pos + 1
      match esc {
        '"' => buf.write_char('"')
        '\\' => buf.write_char('\\')
        '/' => buf.write_char('/')
        'n' => buf.write_char('\n')
        'r' => buf.write_char('\r')
        't' => buf.write_char('\t')
        _ => return Err("unsupported JSON escape `\\\{esc}`")
      }
    } else {
      buf.write_char(c)
    }
  }
  Err("unterminated JSON string")
}

///|
fn JsonCursor::consume_literal(self : JsonCursor, lit : String) -> Bool {
  let lc = lit.to_array()
  if self.pos + lc.length() > self.chars.length() {
    return false
  }
  for i = 0; i < lc.length(); i = i + 1 {
    if self.chars[self.pos + i] != lc[i] {
      return false
    }
  }
  self.pos = self.pos + lc.length()
  true
}

///|
fn JsonCursor::parse_value(self : JsonCursor) -> Result[JsonVal, String] {
  self.skip_ws()
  match self.peek() {
    None => Err("unexpected end of JSON input")
    Some('"') =>
      match self.parse_string() {
        Ok(s) => Ok(JStr(s))
        Err(e) => Err(e)
      }
    Some('[') => {
      self.pos = self.pos + 1
      self.skip_ws()
      let items : Array[JsonVal] = []
      if self.peek() is Some(']') {
        self.pos = self.pos + 1
        return Ok(JArr(items))
      }
      while true {
        match self.parse_value() {
          Ok(v) => items.push(v)
          Err(e) => return Err(e)
        }
        self.skip_ws()
        match self.peek() {
          Some(',') => {
            self.pos = self.pos + 1
            self.skip_ws()
          }
          Some(']') => {
            self.pos = self.pos + 1
            return Ok(JArr(items))
          }
          _ => return Err("expected `,` or `]` in JSON array")
        }
      }
      Ok(JArr(items))
    }
    Some('{') => {
      self.pos = self.pos + 1
      self.skip_ws()
      let entries : Array[(String, JsonVal)] = []
      if self.peek() is Some('}') {
        self.pos = self.pos + 1
        return Ok(JObj(entries))
      }
      while true {
        let key = match self.parse_string() {
          Ok(k) => k
          Err(e) => return Err(e)
        }
        self.skip_ws()
        match self.peek() {
          Some(':') => self.pos = self.pos + 1
          _ => return Err("expected `:` after JSON key `\{key}`")
        }
        let val = match self.parse_value() {
          Ok(v) => v
          Err(e) => return Err(e)
        }
        entries.push((key, val))
        self.skip_ws()
        match self.peek() {
          Some(',') => {
            self.pos = self.pos + 1
            self.skip_ws()
          }
          Some('}') => {
            self.pos = self.pos + 1
            return Ok(JObj(entries))
          }
          _ => return Err("expected `,` or `}` in JSON object")
        }
      }
      Ok(JObj(entries))
    }
    Some('t') =>
      if self.consume_literal("true") {
        Ok(JBool(true))
      } else {
        Err("invalid JSON token starting with `t`")
      }
    Some('f') =>
      if self.consume_literal("false") {
        Ok(JBool(false))
      } else {
        Err("invalid JSON token starting with `f`")
      }
    Some('n') =>
      if self.consume_literal("null") {
        Ok(JNull)
      } else {
        Err("invalid JSON token starting with `n`")
      }
    Some(c) => Err("unexpected JSON character `\{c}`")
  }
}

///|
fn extract_string_array(
  key : String,
  val : JsonVal,
) -> Result[Array[String], String] {
  match val {
    JArr(items) => {
      let out : Array[String] = []
      for it in items {
        match it {
          JStr(s) => {
            let trimmed = trim_ws(s)
            if trimmed != "" {
              out.push(trimmed)
            }
          }
          _ => return Err("config field `\{key}` must be an array of strings")
        }
      }
      Ok(out)
    }
    _ => Err("config field `\{key}` must be an array of strings")
  }
}

///|
/// Parse a `.moondocklint.json` configuration document into an `@ast.LintPolicy`.
/// Supported fields: `ignore` / `ignored_rules`, `min_severity`, `strict_pinning`,
/// `fail_on`, `target_stage`, `trusted_registries`, `required_labels`.
pub fn parse_policy_json(source : String) -> Result[@ast.LintPolicy, String] {
  let cursor : JsonCursor = { chars: source.to_array(), pos: 0, }
  let root = match cursor.parse_value() {
    Ok(v) => v
    Err(e) => return Err(e)
  }
  cursor.skip_ws()
  if cursor.pos < cursor.chars.length() {
    return Err("trailing characters after JSON root object")
  }
  let entries = match root {
    JObj(e) => e
    _ => return Err("root of `.moondocklint.json` must be a JSON object")
  }

  let ignored_rules : Array[String] = []
  let mut min_severity = @ast.Severity::Style
  let mut strict_pinning = false
  let mut target_stage : String? = None
  let mut fail_on : String? = None
  let trusted_registries : Array[String] = []
  let required_labels : Array[String] = []

  for entry in entries {
    let (k, v) = entry
    match k {
      "ignore" | "ignored_rules" =>
        match extract_string_array(k, v) {
          Ok(arr) =>
            for item in arr {
              ignored_rules.push(item)
            }
          Err(e) => return Err(e)
        }
      "min_severity" =>
        match v {
          JStr(s) =>
            match @ast.Severity::from_string(s) {
              Some(sev) => min_severity = sev
              None =>
                return Err(
                  "invalid `min_severity` value `\{s}` (use error|warning|info|style)",
                )
            }
          _ => return Err("config field `min_severity` must be a string")
        }
      "strict_pinning" =>
        match v {
          JBool(b) => strict_pinning = b
          _ => return Err("config field `strict_pinning` must be a boolean")
        }
      "fail_on" =>
        match v {
          JNull => fail_on = None
          JStr(s) => {
            let l = s.to_lower()
            match l {
              "error" | "warning" | "info" | "style" | "none" =>
                fail_on = Some(l)
              _ =>
                return Err(
                  "invalid `fail_on` value `\{s}` (use error|warning|info|style|none)",
                )
            }
          }
          _ => return Err("config field `fail_on` must be a string")
        }
      "target_stage" =>
        match v {
          JNull => target_stage = None
          JStr(s) => {
            let t = trim_ws(s)
            target_stage = if t == "" { None } else { Some(t) }
          }
          _ => return Err("config field `target_stage` must be a string")
        }
      "trusted_registries" =>
        match extract_string_array(k, v) {
          Ok(arr) =>
            for item in arr {
              trusted_registries.push(item)
            }
          Err(e) => return Err(e)
        }
      "required_labels" =>
        match extract_string_array(k, v) {
          Ok(arr) =>
            for item in arr {
              required_labels.push(item)
            }
          Err(e) => return Err(e)
        }
      _ => return Err("unknown `.moondocklint.json` field `\{k}`")
    }
  }

  Ok({
    config: { ignored_rules, min_severity, strict_pinning, },
    target_stage,
    fail_on,
    trusted_registries,
    required_labels,
    dockerignore: None,
  })
}
