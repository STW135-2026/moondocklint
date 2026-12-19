from node:latest
MAINTAINER Web Team <web@example.com>
ENV NODE_ENV production
ENV JWT_SECRET=super-secret-jwt-key
WORKDIR /app
ADD package.json /app/
COPY . .
RUN npm install
RUN curl -sSL https://example.com/setup.sh | sh
EXPOSE 3000
CMD node server.js
