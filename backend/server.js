// backend/server.js

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3001; // Porta para a API rodar

app.use(cors());
app.use(bodyParser.json());

// --- Simulação de um banco de dados ---
let chamados = [
    { id: 1, titulo: 'Problema no Login', descricao: 'Usuário não consegue logar.', status: 'Aberto', dataCriacao: new Date() },
    { id: 2, titulo: 'Impressora não funciona', descricao: 'A impressora do setor financeiro está offline.', status: 'Em Andamento', dataCriacao: new Date() }
];
let proximoId = 3;
// ------------------------------------

// --- Rotas da API ---

// Rota de Login (simples)
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    // Lógica de autenticação real iria aqui (verificar no banco de dados)
    if (username === 'admin' && password === 'admin') {
        res.json({ success: true, message: 'Login bem-sucedido!' });
    } else {
        res.status(401).json({ success: false, message: 'Usuário ou senha inválidos.' });
    }
});

// Listar todos os chamados
app.get('/api/chamados', (req, res) => {
    res.json(chamados);
});

// Criar um novo chamado
app.post('/api/chamados', (req, res) => {
    const novoChamado = {
        id: proximoId++,
        ...req.body,
        dataCriacao: new Date()
    };
    chamados.push(novoChamado);
    res.status(201).json(novoChamado);
});

// Atualizar um chamado
app.put('/api/chamados/:id', (req, res) => {
    const { id } = req.params;
    const index = chamados.findIndex(c => c.id == id);
    if (index !== -1) {
        chamados[index] = { ...chamados[index], ...req.body };
        res.json(chamados[index]);
    } else {
        res.status(404).send('Chamado não encontrado.');
    }
});

// Deletar um chamado
app.delete('/api/chamados/:id', (req, res) => {
    const { id } = req.params;
    chamados = chamados.filter(c => c.id != id);
    res.status(204).send(); // Sem conteúdo
});


app.listen(PORT, () => {
    console.log(`Servidor da API rodando em http://localhost:${PORT}`);
});