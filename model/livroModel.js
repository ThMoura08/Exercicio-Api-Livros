
const conexao = require('./conexao.js');

async function listarTodos() {
    const sql = 'SELECT * FROM livro ORDER BY titulo';

    const [linhas] = await conexao.query(sql);

    return linhas;
}

async function buscarPorId(id) {
    const sql = 'SELECT * FROM livro WHERE id = ?';

    const [linhas] = await conexao.query(sql, [id]);

    return linhas[0];
}

async function cadastrar(dados) {
    const sql = `
        INSERT INTO livro
        (titulo, autor, ano_publicacao, quantidade, data_cadastro)
        VALUES (?, ?, ?, ?, ?)
    `;

    const [resultado] = await conexao.query(sql, [
        dados.titulo,
        dados.autor,
        dados.ano_publicacao,
        dados.quantidade,
        dados.data_cadastro
    ]);

    return resultado.insertId;
}

module.exports = {
    listarTodos,
    buscarPorId,
    cadastrar
};
