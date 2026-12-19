FROM node:20-alpine AS deps
WORKDIR /app
COPY . .
RUN npm install

FROM alpine:latest AS unused-debug
RUN apk add curl bash

FROM deps AS builder
RUN npm run build

FROM nginx:1.27-alpine AS runtime
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf mime.types /etc/nginx
CMD nginx -g "daemon off;"
