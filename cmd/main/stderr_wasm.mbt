///|
fn write_stderr(msg : String) -> Unit {
  println(msg)
}

///|
fn read_stdin() -> Result[String, String] {
  Err("reading stdin (`-`) is only supported on native and Node.js targets")
}
