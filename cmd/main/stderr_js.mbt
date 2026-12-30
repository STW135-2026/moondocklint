///|
extern "js" fn js_write_stderr(msg : String) -> Unit =
  #|(msg) => {
  #|  if (typeof process !== "undefined" && process.stderr) {
  #|    process.stderr.write(msg);
  #|  } else if (typeof console !== "undefined") {
  #|    console.error(msg);
  #|  }
  #|}

///|
extern "js" fn js_read_stdin() -> String =
  #|() => {
  #|  try {
  #|    const fs = require("fs");
  #|    return "OK:" + fs.readFileSync(0, "utf8");
  #|  } catch (e) {
  #|    return "ERR:" + String(e);
  #|  }
  #|}

///|
fn write_stderr(msg : String) -> Unit {
  js_write_stderr(msg)
}

///|
fn read_stdin() -> Result[String, String] {
  let raw = js_read_stdin()
  if raw.has_prefix("OK:") {
    let chars = raw.to_array()
    let buf = StringBuilder()
    for i = 3; i < chars.length(); i = i + 1 {
      buf.write_char(chars[i])
    }
    Ok(buf.to_string())
  } else {
    Err(raw)
  }
}
