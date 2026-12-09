FROM alpine:3.21

RUN apk add --no-cache \
    openssh \
    nodejs \
    npm

WORKDIR /app

COPY package.json /app/package.json

RUN npm install --omit=dev

COPY . /app/

RUN chmod +x /app/entrypoint.sh \
    && test -f /app/server.js \
    && echo "SERVER.JS FOUND SUCCESSFULLY" \
    && ssh-keygen -A

EXPOSE 8080

CMD ["/app/entrypoint.sh"]
