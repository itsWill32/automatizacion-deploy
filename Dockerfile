# Usa una imagen base ligera de Node.js
FROM node:18-alpine

# Establece el directorio de trabajo dentro del contenedor
WORKDIR /usr/src/app


COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

# El comando para iniciar la aplicación cuando el contenedor arranque
CMD ["npm", "run", "dev"]