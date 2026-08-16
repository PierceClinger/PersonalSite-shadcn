FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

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
