const http = require("http");
const WebSocket = require("ws");
const net = require("net");

const PORT = process.env.PORT || 8000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/plain"
    });

    res.end("RvX SSH Server Online");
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
        wss.emit("connection", ws);
    });
});

wss.on("connection", ws => {
    const ssh = net.connect(2222, "127.0.0.1");

    ws.on("message", data => {
        if (ssh.writable) ssh.write(data);
    });

    ssh.on("data", data => {
        if (ws.readyState === WebSocket.OPEN) {
            ws.send(data);
        }
    });

    ws.on("close", () => ssh.destroy());
    ssh.on("close", () => ws.close());

    ssh.on("error", () => ws.close());
});

server.listen(PORT, "0.0.0.0", () => {
    console.log("SSH WebSocket running on " + PORT);
});
