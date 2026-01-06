FROM node:22-alpine3.21

WORKDIR /back

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 4242

CMD ["npm", "run", "build"]