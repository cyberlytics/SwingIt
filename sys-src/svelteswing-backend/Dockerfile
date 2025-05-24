FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
#RUN node node_modules/db-migrate/bin/db-migrate up --config database/database.json --migrations-dir database/migrations
EXPOSE ${PORT}
CMD [ "npm", "run", "dev" ]