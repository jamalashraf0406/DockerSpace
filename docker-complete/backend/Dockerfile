FROM node:14

WORKDIR /app

COPY package.json .

RUN npm install

COPY . .

EXPOSE 80

ENV MONGO_USERNAME=root
ENV MONGO_PASSWORD=secret

CMD ["npm", "start"]
