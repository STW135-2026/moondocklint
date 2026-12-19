# syntax=docker/dockerfile:1.7
FROM golang:1.23.4-alpine AS builder
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/server ./cmd/server

FROM gcr.io/distroless/static-debian12:nonroot AS runtime
LABEL org.opencontainers.image.title="clean-go-service"
COPY --from=builder /out/server /server
EXPOSE 8080/tcp
ENTRYPOINT ["/server"]
