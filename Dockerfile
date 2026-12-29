# DeepEdge.ai Next.js — local / self-hosted Docker image.
# Build:  docker build -t deepedge-web .
# Run:    docker run --rm -p 3102:3102 deepedge-web
# Open:   http://localhost:3102
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3102
RUN addgroup -S app && adduser -S app -G app
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
RUN mkdir -p /app/data && chown app:app /app/data && chmod 700 /app/data
ENV INQUIRIES_DIR=/app/data
VOLUME /app/data
USER app
EXPOSE 3102
CMD ["node", "server.js"]
