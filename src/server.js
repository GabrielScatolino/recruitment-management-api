// Importa a biblioteca Express.
// O Express facilita a criação de servidores e APIs em Node.js.
const express = require("express");

// Importa a conexão com o banco de dados PostgreSQL.
// O objeto "pool" foi criado no arquivo db.js e será usado
// para executar comandos SQL.
const pool = require("./database/db");

// Cria uma instância da aplicação Express.
// A partir desta variável configuramos rotas, middlewares e servidor.
const app = express();

// Middleware que permite ao Express entender JSON.
// Será essencial quando começarmos a receber dados enviados
// pelo cliente através de requisições POST e PUT.
app.use(express.json());


// ====================================================
// ROTA: GET /empresas
// ====================================================
//
// Quando alguém acessar:
//
// http://localhost:3000/empresas
//
// Esta função será executada.
//
// O método GET é utilizado para CONSULTAR dados.
// ====================================================
app.get("/empresas", async (req, res) => {

  try {

    // Executa uma consulta SQL no PostgreSQL.
    //
    // SELECT = buscar dados
    // *      = todas as colunas
    // FROM   = da tabela indicada
    //
    // Tradução:
    // "Busque todas as colunas de todos os registros
    // da tabela empresas."
    //
    // O await faz o Node.js esperar a resposta do banco
    // antes de continuar a execução.
    const resultado = await pool.query(
      "SELECT * FROM empresas"
    );

    // Envia para o cliente apenas os registros retornados.
    //
    // resultado possui várias informações:
    // - rows
    // - rowCount
    // - fields
    // etc.
    //
    // Como queremos apenas os dados encontrados,
    // utilizamos resultado.rows.
    //
    // O Express converte automaticamente o conteúdo
    // para JSON.
    res.json(resultado.rows);

  } catch (erro) {

    // Caso ocorra algum erro durante a consulta,
    // ele será exibido no terminal.
    //
    // Exemplos:
    // - banco desligado
    // - tabela inexistente
    // - erro de autenticação
    console.error(erro);

    // Retorna um erro HTTP 500 para o cliente.
    //
    // Código 500 = Erro interno do servidor.
    //
    // O cliente receberá:
    // {
    //   "erro": "Erro ao buscar empresas"
    // }
    res.status(500).json({
      erro: "Erro ao buscar empresas"
    });

  }

});


// ====================================================
// ROTA: GET /empresas/:id
// ====================================================
//
// Busca uma empresa específica pelo seu ID.
// Exemplo:
// http://localhost:3000/empresas/1
//
app.get("/empresas/:id", async (req, res) => {

  try {

    // Captura o ID informado na URL.
    // Exemplo: /empresas/1 → id = 1
    const id = req.params.id;

    // Executa uma consulta SQL para buscar apenas
    // a empresa cujo ID corresponde ao informado.
    //
    // O $1 é um parâmetro SQL. O valor que será colocado
    // nele é passado no array [id].
    const resultado = await pool.query(
      "SELECT * FROM empresas WHERE id_empresa = $1",
      [id]
    );

    // Retorna os dados encontrados em formato JSON.
    res.json(resultado.rows);

  } catch (erro) {

    // Exibe o erro no terminal para facilitar a depuração.
    console.error(erro);

    // Retorna um erro 500 para o cliente.
    res.status(500).json({
      erro: "Erro ao buscar empresa"
    });

  }

});

// ====================================================
// ROTA: POST /empresas
// ====================================================
//
// Cadastra uma nova empresa no banco de dados.
// Os dados são enviados no corpo (body) da requisição.
//
app.post("/empresas", async (req, res) => {

  try {

    // Extrai os dados enviados pelo cliente.
    const { nome, email, setor } = req.body;

    // Executa o INSERT no banco de dados.
    await pool.query(
      `INSERT INTO empresas (nome, email, setor)
       VALUES ($1, $2, $3)`,
      [nome, email, setor]
    );

    // Retorna uma mensagem informando que a operação foi concluída.
    res.status(201).json({
      mensagem: "Empresa cadastrada com sucesso!"
    });

  } catch (erro) {

    // Mostra o erro no terminal.
    console.error(erro);

    // Retorna erro para quem chamou a API.
    res.status(500).json({
      erro: "Erro ao cadastrar empresa"
    });

  }

});

// ====================================================
// ROTA: PUT /empresas/:id
// ====================================================
//
// Atualiza os dados de uma empresa existente.
//
// Exemplo:
// PUT http://localhost:3000/empresas/1
//
app.put("/empresas/:id", async (req, res) => {

  try {

    // Captura o ID informado na URL.
    const id = req.params.id;

    // Captura os novos dados enviados pelo cliente.
    const { nome, email, setor } = req.body;

    // Executa o UPDATE no banco de dados.
    await pool.query(
      `UPDATE empresas
       SET nome = $1,
           email = $2,
           setor = $3
       WHERE id_empresa = $4`,
      [nome, email, setor, id]
    );

    // Retorna uma mensagem de sucesso.
    res.json({
      mensagem: "Empresa atualizada com sucesso!"
    });

  } catch (erro) {

    // Exibe o erro no terminal.
    console.error(erro);

    // Retorna um erro para o cliente.
    res.status(500).json({
      erro: "Erro ao atualizar empresa"
    });

  }

});

// ====================================================
// ROTA: DELETE /empresas/:id
// ====================================================
//
// Remove uma empresa do banco de dados.
//
// Exemplo:
// DELETE http://localhost:3000/empresas/1
//
app.delete("/empresas/:id", async (req, res) => {

  try {

    // Captura o ID informado na URL.
    const id = req.params.id;

    // Executa o DELETE no banco de dados.
    await pool.query(
      "DELETE FROM empresas WHERE id_empresa = $1",
      [id]
    );

    // Retorna uma mensagem de sucesso.
    res.json({
      mensagem: "Empresa removida com sucesso!"
    });

  } catch (erro) {

    // Exibe o erro no terminal.
    console.error(erro);

    // Retorna erro para o cliente.
    res.status(500).json({
      erro: "Erro ao remover empresa"
    });

  }

});

// Inicia o servidor na porta 3000.
//
// Após executar "npm run dev", a API ficará disponível em:
//
// http://localhost:3000
//
// e também:
//
// http://localhost:3000/empresas
app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});
