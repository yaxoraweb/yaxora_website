FROM node:20-alpine

RUN apk add --no-cache unzip

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src ./src
RUN npm run build

ENV PORT=8080
EXPOSE 8080

CMD ["npm", "start"]
