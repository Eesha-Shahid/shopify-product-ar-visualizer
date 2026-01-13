# Use Node 20 LTS Alpine
FROM node:20-alpine

# Install system dependencies
RUN apk add --no-cache openssl bash git

# Set working directory
WORKDIR /app

# Expose port
EXPOSE 3000

# Set environment
ENV NODE_ENV=production

# Copy package files first for caching
COPY package.json package-lock.json ./

# Install all dependencies (including dev for build)
RUN npm ci && npm cache clean --force

# Copy rest of the app
COPY . .

# Build the app
RUN npm run build

# Remove dev dependencies to reduce image size
RUN npm prune --omit=dev

# Optional: remove CLI if present
RUN npm remove @shopify/cli || true

# Default start command
CMD ["npm", "run", "docker-start"]
