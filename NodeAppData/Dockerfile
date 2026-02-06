FROM node:14

WORKDIR /app

COPY package.json .

RUN npm install

COPY . .

ARG DEFAULT_PORT=80

ENV PORT $DEFAULT_PORT

EXPOSE $PORT

# ----- Below instruction create anonymous volume that we are not looking for 
# as it is getting deleted when container get stoped and we are not managing it.
# VOLUME [ "/app/feedback" ]

# CMD ["node", "server.js"]
CMD [ "npm", "start" ]