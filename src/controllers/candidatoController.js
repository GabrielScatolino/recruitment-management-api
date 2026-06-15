// Importa a conexão com o banco de dados.
const pool = require("../database/db");

// ====================================================
// Buscar todos os candidatos
// ====================================================
async function buscarTodos(req, res) {

    try {

        const resultado = await pool.query(
            "SELECT * FROM candidatos"
        );

        res.json(resultado.rows);

    } catch (erro) {

        console.error(erro);

        res.status(500).json({
            erro: "Erro ao buscar candidatos"
        });

    }

}

// ====================================================
// Buscar candidato por ID
// ====================================================
async function buscarPorId(req, res) {

    try {

        const id = req.params.id;

        const resultado = await pool.query(
            "SELECT * FROM candidatos WHERE id_candidato = $1",
            [id]
        );

        res.json(resultado.rows);

    } catch (erro) {

        console.error(erro);

        res.status(500).json({
            erro: "Erro ao buscar candidato"
        });

    }

}

// ====================================================
// Cadastrar candidato
// ====================================================
async function criar(req, res) {

    try {

        const { nome, email, telefone } = req.body;

        await pool.query(
            `INSERT INTO candidatos (nome, email, telefone)
             VALUES ($1, $2, $3)`,
            [nome, email, telefone]
        );

        res.status(201).json({
            mensagem: "Candidato cadastrado com sucesso!"
        });

    } catch (erro) {

        console.error(erro);

        res.status(500).json({
            erro: "Erro ao cadastrar candidato"
        });

    }

}

// ====================================================
// Atualizar candidato
// ====================================================
async function atualizar(req, res) {

    try {

        const id = req.params.id;
        const { nome, email, telefone } = req.body;

        await pool.query(
            `UPDATE candidatos
             SET nome = $1,
                 email = $2,
                 telefone = $3
             WHERE id_candidato = $4`,
            [nome, email, telefone, id]
        );

        res.json({
            mensagem: "Candidato atualizado com sucesso!"
        });

    } catch (erro) {

        console.error(erro);

        res.status(500).json({
            erro: "Erro ao atualizar candidato"
        });

    }

}

// ====================================================
// Remover candidato
// ====================================================
async function remover(req, res) {

    try {

        const id = req.params.id;

        await pool.query(
            "DELETE FROM candidatos WHERE id_candidato = $1",
            [id]
        );

        res.json({
            mensagem: "Candidato removido com sucesso!"
        });

    } catch (erro) {

        console.error(erro);

        res.status(500).json({
            erro: "Erro ao remover candidato"
        });

    }

}

// Exporta todas as funções.
module.exports = {
    buscarTodos,
    buscarPorId,
    criar,
    atualizar,
    remover
};