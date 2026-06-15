// Importa a conexão com o banco de dados.
const pool = require("../database/db");

// ====================================================
// Buscar todas as empresas
// ====================================================
async function buscarTodas(req, res) {

    try {

        const resultado = await pool.query(
            "SELECT * FROM empresas"
        );

        res.json(resultado.rows);

    } catch (erro) {

        console.error(erro);

        res.status(500).json({
            erro: "Erro ao buscar empresas"
        });

    }

}

// ====================================================
// Buscar empresa por ID
// ====================================================
async function buscarPorId(req, res) {

    try {

        const id = req.params.id;

        const resultado = await pool.query(
            "SELECT * FROM empresas WHERE id_empresa = $1",
            [id]
        );

        res.json(resultado.rows);

    } catch (erro) {

        console.error(erro);

        res.status(500).json({
            erro: "Erro ao buscar empresa"
        });

    }

}

// ====================================================
// Cadastrar empresa
// ====================================================
async function criar(req, res) {

    try {

        const { nome, email, setor } = req.body;

        await pool.query(
            `INSERT INTO empresas (nome, email, setor)
             VALUES ($1, $2, $3)`,
            [nome, email, setor]
        );

        res.status(201).json({
            mensagem: "Empresa cadastrada com sucesso!"
        });

    } catch (erro) {

        console.error(erro);

        res.status(500).json({
            erro: "Erro ao cadastrar empresa"
        });

    }

}

// ====================================================
// Atualizar empresa
// ====================================================
async function atualizar(req, res) {

    try {

        const id = req.params.id;
        const { nome, email, setor } = req.body;

        await pool.query(
            `UPDATE empresas
             SET nome = $1,
                 email = $2,
                 setor = $3
             WHERE id_empresa = $4`,
            [nome, email, setor, id]
        );

        res.json({
            mensagem: "Empresa atualizada com sucesso!"
        });

    } catch (erro) {

        console.error(erro);

        res.status(500).json({
            erro: "Erro ao atualizar empresa"
        });

    }

}

// ====================================================
// Remover empresa
// ====================================================
async function remover(req, res) {

    try {

        const id = req.params.id;

        await pool.query(
            "DELETE FROM empresas WHERE id_empresa = $1",
            [id]
        );

        res.json({
            mensagem: "Empresa removida com sucesso!"
        });

    } catch (erro) {

        console.error(erro);

        res.status(500).json({
            erro: "Erro ao remover empresa"
        });

    }

}

// Exporta todas as funções.
module.exports = {
    buscarTodas,
    buscarPorId,
    criar,
    atualizar,
    remover
};