FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Vite env vars are compile-time, baked into the static bundle (same as the platform
# portal's VITE_*_URL build args) - without this the built bundle keeps BlogApiService.ts's
# localhost:8094 dev fallback, which no visitor's browser can reach.
ARG VITE_BLOG_MANAGER_URL=https://blog-manager.pierceclinger.com
ENV VITE_BLOG_MANAGER_URL=$VITE_BLOG_MANAGER_URL

# Client bundle (Vite -> dist/src/client) and server (tsc -> dist/src/server),
# same split server.ts's express.static('../client') and import paths expect.
RUN npm run build && npm run tsc

FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY --from=build /app/dist ./dist

EXPOSE 5000
CMD ["node", "dist/src/server/server.js"]
