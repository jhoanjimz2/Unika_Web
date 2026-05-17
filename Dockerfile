# Stage 1: Build dell'app Angular
FROM node:20.15.0-alpine

# Aggiungi il flag --max-old-space-size all'entrypoint
ENV NODE_OPTIONS="--max-old-space-size=4096"

# Imposta la directory di lavoro
WORKDIR /app

# Copia i file dei package e installa le dipendenze
COPY package*.json ./
RUN npm install -g npm@10.7.0
RUN npm install --global @angular/cli@18.2.12
RUN npm install --force



# Copia il resto del codice sorgente
COPY . .
RUN ng version

# Esegui la build in modalità produzione
RUN npm run build

# start app
#RUN yarn build

EXPOSE 3111

#ENTRYPOINT ["yarn"]
CMD ["ng", "serve", "--host", "0.0.0.0", "--port", "3111"]

# UNIKA web