FROM node:22-bookworm 

WORKDIR /usr/src/app

COPY package.json ./
RUN npm install

COPY index.js ./
COPY entrypoint.sh ./entrypoint.sh
RUN chmod +x entrypoint.sh

EXPOSE 8000

ENTRYPOINT ["./entrypoint.sh"]
CMD ["node", "index.js"]