# FASE 1: Construcción de la app Next.js
FROM node:22.14.0 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# FASE 2: Imagen de producción con Node.js (Next.js standalone)
FROM node:22.14.0 AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
COPY --from=builder /app/.env ./
EXPOSE 3000
CMD ["node", "server.js"]
