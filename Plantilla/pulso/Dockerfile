FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY app ./app
ENV PORT=3000 APP_NAME=pulso
EXPOSE 3000
USER node
CMD ["node", "app/server.js"]
