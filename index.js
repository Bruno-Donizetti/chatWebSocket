const express = require("express");
const http = require('http');
const {Server} = require('socket.io');

const app = express();
app.use(express.static("view"));

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*"}});

app.get("/", (req, res) => {
    return res.sendFile(__dirname + "/view/index.html");
})

app.get("/chat", (req, res) => {
    return res.sendFile(__dirname + "/view/chat.html");
});

app.get("/chat/:nome", (req, res) => {
    const {nome} = req.params;

    // se não houver nenhum nome como paremtro, retorna para pagina inicial
    if (!nome) {
        return res.sendFile(__dirname + "/view/index.html");
    }

    return res.redirect("/chat?nome=" + nome);
});

io.on('connection', (socket) => {
    console.log("Usuario conectado");

    socket.on('mensagem', (msg) => {
        
        io.emit('mensagem', {
            id: socket.id,
            usuario: msg.usuario,
            mensagem: msg.mensagem
        });
    });
});




server.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");  
});