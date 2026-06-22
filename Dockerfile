# Use the official Node.js 20 lightweight Alpine image
FROM node:20-alpine AS builder

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json (if available)
COPY package*.json ./

# Install ALL dependencies (including devDependencies required for compile phase)
RUN npm clean-install || npm install

# Copy all code files from workspace root
COPY . .

# Run production build (compiles client assets and bundles server.ts)
RUN npm run build

# --- Production Runtime Image ---
FROM node:20-alpine AS runner

WORKDIR /app

# Set product run state
ENV NODE_ENV=production
ENV PORT=3000

# Copy package files
COPY package*.json ./

# Install only production dependencies to maintain a lightweight image footprint
RUN npm install --only=production

# Copy compiled resources and assets from builder phase
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/db.json ./db.json

# Expose production port 3000
EXPOSE 3000

# Start production server
CMD ["npm", "start"]
