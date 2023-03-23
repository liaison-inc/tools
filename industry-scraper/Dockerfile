FROM node:18

WORKDIR /opt/app

COPY package*.json .
RUN npm ci
COPY . .

CMD ["node", "index.mjs"]
