# 💬 Chat Local com WebSockets

Projeto de chat em tempo real desenvolvido para aprender na prática como funcionam WebSockets com Node.js e Socket.IO.

---

## 🚀 Tecnologias utilizadas

- **Node.js** — ambiente de execução JavaScript no servidor
- **Express** — framework web para gerenciar rotas e servir arquivos estáticos
- **Socket.IO** — biblioteca que abstrai WebSockets e permite comunicação bidirecional em tempo real
- **HTML/CSS** — interface do chat construída sem frameworks adicionais

---

## 📁 Estrutura do projeto

```
chatWebSocket/
├── index.js          # Servidor principal (Express + Socket.IO)
├── package.json      # Dependências do projeto
└── view/
    ├── index.html    # Página inicial (entrada do nome)
    └── chat.html     # Página do chat em tempo real
```

---

## ⚙️ Como executar

**Pré-requisitos:** Node.js instalado na máquina.

```bash
# 1. Clone o repositório ou extraia o projeto
cd chatWebSocket

# 2. Instale as dependências
npm install

# 3. Inicie o servidor
node index.js
```

Acesse no navegador: [http://localhost:3000](http://localhost:3000)

Para testar o chat em tempo real, abra a mesma URL em duas abas ou navegadores diferentes.

---

## 🔄 Fluxo da aplicação

```
Usuário digita o nome
        ↓
Redirecionado para /chat/nome
        ↓
Servidor redireciona para /chat?nome=nome
        ↓
Página do chat conecta ao Socket.IO
        ↓
Usuário envia mensagem → socket.emit('mensagem')
        ↓
Servidor recebe e retransmite para todos → io.emit('mensagem')
        ↓
Todos os clientes conectados recebem a mensagem
```

---

## 🧠 Conceitos aprendidos

### HTTP vs WebSocket

No HTTP tradicional, o cliente precisa fazer uma nova requisição a cada vez que quer buscar ou enviar dados. Com WebSockets, a conexão é estabelecida uma única vez e permanece aberta — o servidor consegue enviar dados para os clientes a qualquer momento, sem eles precisarem perguntar.

### Socket.IO

O Socket.IO é construído em cima dos WebSockets e adiciona funcionalidades como reconexão automática e fallback para polling (caso WebSocket não seja suportado). Neste projeto, dois eventos customizados são utilizados:

- `mensagem` — emitido pelo cliente ao enviar uma mensagem; o servidor captura e retransmite para todos com `io.emit()`
- `connect` — emitido automaticamente pelo Socket.IO quando a conexão é estabelecida; usado no front para capturar o `socket.id`

### Identificação de mensagens

Cada conexão recebe um `socket.id` único. Quando o servidor retransmite uma mensagem, inclui o `id` de quem a enviou. O front-end compara esse `id` com o seu próprio para decidir se exibe o balão como mensagem própria (azul, à direita) ou recebida (cinza, à esquerda).

---

## 📌 Observações

- O CORS está configurado com `origin: "*"`, o que é adequado para ambiente de desenvolvimento local
- Não há persistência de mensagens — o histórico do chat é perdido ao recarregar a página
- O projeto não implementa autenticação ou salas separadas, mantendo o foco nos conceitos básicos de WebSocket
