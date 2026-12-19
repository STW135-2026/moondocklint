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
fn write_stderr(msg : String) -> Unit {
  js_write_stderr(msg)
}
