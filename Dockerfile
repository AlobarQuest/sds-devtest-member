FROM node@sha256:bb1bfa8eeb0ecbb463fc52f1b689d147b73f53cc57ab6cf0d22eb27504e27070
WORKDIR /app
COPY . .
RUN npm ci --omit=dev --ignore-scripts
ARG SOURCE_COMMIT
ENV SOURCE_COMMIT=$SOURCE_COMMIT NODE_ENV=production
USER node
EXPOSE 3000
CMD ["node", "server.js"]
