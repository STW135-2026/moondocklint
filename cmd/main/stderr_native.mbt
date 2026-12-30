///|
#borrow(data)
extern "c" fn moondocklint_write_stderr(data : Bytes, len : Int32) -> Unit = "moondocklint_write_stderr"

///|
#borrow(buf)
extern "c" fn moondocklint_read_stdin_chunk(
  buf : FixedArray[Byte],
  cap : Int32,
) -> Int32 = "moondocklint_read_stdin_chunk"

///|
fn encode_utf8(s : String) -> Bytes {
  let out : Array[Byte] = []
  for ch in s {
    let cp = ch.to_int()
    if cp < 0x80 {
      out.push(cp.to_byte())
    } else if cp < 0x800 {
      out.push((0xC0 | (cp >> 6)).to_byte())
      out.push((0x80 | (cp & 0x3F)).to_byte())
    } else if cp < 0x10000 {
      out.push((0xE0 | (cp >> 12)).to_byte())
      out.push((0x80 | ((cp >> 6) & 0x3F)).to_byte())
      out.push((0x80 | (cp & 0x3F)).to_byte())
    } else {
      out.push((0xF0 | (cp >> 18)).to_byte())
      out.push((0x80 | ((cp >> 12) & 0x3F)).to_byte())
      out.push((0x80 | ((cp >> 6) & 0x3F)).to_byte())
      out.push((0x80 | (cp & 0x3F)).to_byte())
    }
  }
  Bytes::from_array(out)
}

///|
fn decode_utf8(bytes : Array[Byte]) -> String {
  let buf = StringBuilder()
  let n = bytes.length()
  let mut i = 0
  while i < n {
    let b0 = bytes[i].to_int() & 0xFF
    if b0 < 0x80 {
      buf.write_char(Int32::unsafe_to_char(b0))
      i = i + 1
    } else if (b0 & 0xE0) == 0xC0 && i + 1 < n {
      let b1 = bytes[i + 1].to_int() & 0xFF
      let cp = ((b0 & 0x1F) << 6) | (b1 & 0x3F)
      buf.write_char(Int32::unsafe_to_char(cp))
      i = i + 2
    } else if (b0 & 0xF0) == 0xE0 && i + 2 < n {
      let b1 = bytes[i + 1].to_int() & 0xFF
      let b2 = bytes[i + 2].to_int() & 0xFF
      let cp = ((b0 & 0x0F) << 12) | ((b1 & 0x3F) << 6) | (b2 & 0x3F)
      buf.write_char(Int32::unsafe_to_char(cp))
      i = i + 3
    } else if (b0 & 0xF8) == 0xF0 && i + 3 < n {
      let b1 = bytes[i + 1].to_int() & 0xFF
      let b2 = bytes[i + 2].to_int() & 0xFF
      let b3 = bytes[i + 3].to_int() & 0xFF
      let cp = ((b0 & 0x07) << 18) |
        ((b1 & 0x3F) << 12) |
        ((b2 & 0x3F) << 6) |
        (b3 & 0x3F)
      buf.write_char(Int32::unsafe_to_char(cp))
      i = i + 4
    } else {
      buf.write_char('\u{FFFD}')
      i = i + 1
    }
  }
  buf.to_string()
}

///|
fn write_stderr(msg : String) -> Unit {
  let bytes = encode_utf8(msg)
  moondocklint_write_stderr(bytes, bytes.length())
}

///|
fn read_stdin() -> Result[String, String] {
  let chunk = FixedArray::make(4096, b'\x00')
  let all : Array[Byte] = []
  while true {
    let n = moondocklint_read_stdin_chunk(chunk, 4096)
    if n < 0 {
      return Err("I/O error while reading stdin")
    }
    if n == 0 {
      break
    }
    for i = 0; i < n; i = i + 1 {
      all.push(chunk[i])
    }
  }
  Ok(decode_utf8(all))
}
