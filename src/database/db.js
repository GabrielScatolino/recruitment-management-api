// Importa a classe Pool da biblioteca "pg".
// A biblioteca pg é responsável por permitir que o Node.js
// se conecte ao PostgreSQL.
//
// Pool = "Piscina de conexões"
// Em vez de criar uma nova conexão toda vez que uma consulta
// é feita, o Pool gerencia várias conexões de forma eficiente.
const { Pool } = require("pg");

// Carrega as variáveis definidas no arquivo .env.
//
// Sem essa linha, process.env.DB_HOST,
// process.env.DB_USER, etc., ficariam undefined.
//
// É uma boa prática guardar dados sensíveis (senha, usuário,
// nome do banco) fora do código-fonte.
require("dotenv").config();


// ====================================================
// CRIAÇÃO DA CONEXÃO COM O POSTGRESQL
// ====================================================
//
// Aqui criamos um Pool de conexões.
//
// Os dados são lidos do arquivo .env.
//
// Exemplo:
//
// DB_HOST=localhost
// DB_PORT=5432
// DB_USER=postgres
// DB_PASSWORD=minhasenha
// DB_NAME=recrutamento_db
//
// ====================================================
const pool = new Pool({

    // Endereço onde o PostgreSQL está rodando.
    // Como está instalado na sua máquina:
    // localhost = próprio computador.
    host: process.env.DB_HOST,

    // Porta utilizada pelo PostgreSQL.
    // O padrão é 5432.
    port: process.env.DB_PORT,

    // Usuário que será utilizado para acessar o banco.
    user: process.env.DB_USER,

    // Senha do usuário informado acima.
    password: process.env.DB_PASSWORD,

    // Nome do banco de dados que a aplicação utilizará.
    database: process.env.DB_NAME
});


// ====================================================
// EXPORTAÇÃO
// ====================================================
//
// Exporta o objeto pool para que outros arquivos
// possam utilizá-lo.
//
// Exemplo:
//
// const pool = require("./database/db");
//
// pool.query("SELECT * FROM empresas");
//
// Sem o module.exports, a conexão ficaria disponível
// apenas dentro deste arquivo.
// ====================================================
module.exports = pool;