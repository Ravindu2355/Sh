FROM alpine:3.21

RUN apk add --no-cache \
    openssh \
    nodejs \
    npm \
    bash

WORKDIR /app

COPY package.json .
RUN npm install --omit=dev

COPY entrypoint.sh .
COPY sshd_config .

RUN chmod +x entrypoint.sh

EXPOSE 2222 8000

CMD ["./entrypoint.sh"]
