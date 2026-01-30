FROM node:22-alpine3.21

WORKDIR /front

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 4343

CMD ["npm", "run", "dev"]