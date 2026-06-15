// Importa o Express.
const express = require("express");

// Importa as rotas de empresas.
const empresaRoutes = require("./routes/empresaRoutes");

// Importa as rotas de candidatos.
const candidatoRoutes = require("./routes/candidatoRoutes");

// Cria a aplicação.
const app = express();

// Permite que a API receba JSON.
app.use(express.json());

// Todas as rotas definidas em empresaRoutes
// ficarão disponíveis a partir de /empresas.
app.use("/empresas", empresaRoutes);

// Todas as rotas definidas em candidatoRoutes
// ficarão disponíveis a partir de /candidato.
app.use("/candidatos", candidatoRoutes);

// Exporta a aplicação para que o server.js possa utilizá-la.
module.exports = app;