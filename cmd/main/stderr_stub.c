#include <stdio.h>
#include <stdint.h>

void moondocklint_write_stderr(const uint8_t *data, int32_t len) {
  if (data != NULL && len > 0) {
    fwrite(data, 1, (size_t)len, stderr);
    fflush(stderr);
  }
}

int32_t moondocklint_read_stdin_chunk(uint8_t *buf, int32_t cap) {
  if (buf == NULL || cap <= 0) {
    return 0;
  }
  size_t n = fread(buf, 1, (size_t)cap, stdin);
  if (n == 0 && ferror(stdin)) {
    return -1;
  }
  return (int32_t)n;
}
