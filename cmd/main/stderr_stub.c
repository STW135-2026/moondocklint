#include <stdio.h>
#include <stdint.h>

void moondocklint_write_stderr(const uint8_t *data, int32_t len) {
  if (data != NULL && len > 0) {
    fwrite(data, 1, (size_t)len, stderr);
    fflush(stderr);
  }
}
