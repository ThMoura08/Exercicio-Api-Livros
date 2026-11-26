
const express = require('express');
const livroController = require('../controller/livroController.js');

const app = express();

const PORTA = process.env.PORT;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('API da Biblioteca funcionando');
});

app.get('/livros', livroController.listar);

app.get('/livros/:id', livroController.buscar);

app.post('/livros', livroController.cadastrar);

app.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
