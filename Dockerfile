FROM node:16-alpine as builder
RUN apk --no-cache --update --virtual build-dependencies add
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build --omit=dev
FROM nginx:1.17.10-alpine
COPY --from=builder /usr/src/app/dist/pieous-ui/ /usr/share/nginx/html
COPY --from=builder /usr/src/app/replace_api_url.sh /
CMD ["sh", "replace_api_url.sh"]
