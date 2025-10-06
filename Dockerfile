FROM node:22-alpine

RUN addgroup react && adduser -S -G react react
USER root
RUN apk add --no-cache python3 make g++ libc6-compat

USER react
WORKDIR /app/

COPY --chown=react package*.json ./

RUN npm install --omit=dev=false

COPY --chown=react config.env ./config.env

COPY --chown=react . .

EXPOSE 3000
CMD ["npm", "run", "start"]