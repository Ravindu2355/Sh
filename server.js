const http = require("http");
const WebSocket = require("ws");
const net = require("net");

const PORT = process.env.PORT || 8000;
const SSH_HOST = "127.0.0.1";
const SSH_PORT = 2222;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/plain"
    });

    res.end("RvX SSH WebSocket Server Online");
});

const wss = new WebSocket.Server({
    noServer: true
});

server.on("upgrade", (req, socket, head) => {
    if (req.url !== "/ssh") {
        socket.destroy();
        return;
    }

    wss.handleUpgrade(req, socket, head, ws => {
        wss.emit("connection", ws, req);
    });
});

wss.on("connection", ws => {
    const ssh = net.connect(SSH_PORT, SSH_HOST);

    ws.on("message", data => {
        if (ssh.writable) ssh.write(data);
    });

    ssh.on("data", data => {
        if (ws.readyState === WebSocket.OPEN) {
            ws.send(data);
        }
    });

    ssh.on("error", () => ws.close());

    ws.on("close", () => ssh.destroy());
    ssh.on("close", () => ws.close());
});

server.listen(PORT, "0.0.0.0", () => {
    console.log("RvX SSH WS listening:", PORT);
});
