# syntax=docker/dockerfile:1.7
FROM ${BASE_TOOLS}:3.20 AS tools
RUN apk add --no-cache curl=8.9.0-r0

FROM debian:12-slim AS dev
WORKDIR /app
COPY .env /app/.env
RUN apt-get update && apt-get upgrade -y && apt-get install curl
COPY <<EOF1 <<EOF2 /app/
hello
EOF1
world
EOF2
USER 10001
HEALTHCHECK NONE
CMD ["/bin/sh"]

FROM alpine:3.20 AS runtime
WORKDIR /app
RUN --mount=type=bind,from=tools,source=/etc/os-release,target=/tmp/os-release \
    cat /tmp/os-release > /app/tools-info.txt
USER 10001
HEALTHCHECK NONE
CMD ["cat", "/app/tools-info.txt"]
