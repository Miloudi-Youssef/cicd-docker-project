FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY src/ ./src/
COPY public/ ./public/

ARG VERSION=dev
ENV APP_VERSION=$VERSION

EXPOSE 3000

USER node

CMD ["node", "src/server.js"]
