FROM node:12.11 as build

WORKDIR /home/front

COPY ./package*.json ./
RUN npm install && npm install -g cross-env

COPY . ./
RUN npm run tsc
RUN npm run build

FROM nginx:1.18-alpine
COPY --from=build /home/front/build /usr/share/nginx/html

CMD ["nginx", "-g", "daemon off;"]
