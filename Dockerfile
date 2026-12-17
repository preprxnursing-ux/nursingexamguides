FROM node:24-slim

WORKDIR /app

# Install dependencies cleanly
COPY package*.json ./
RUN npm ci

# Copy application source and build production Vite SPA
COPY . .
RUN npm run build

# Ensure SQLite data directory exists
RUN mkdir -p /app/data

ENV NODE_ENV=production
ENV PORT=4000
ENV DATA_DIR=/app/data

EXPOSE 4000

CMD ["node", "server/server.js"]
