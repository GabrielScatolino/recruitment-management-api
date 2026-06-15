// Importa a aplicação configurada no app.js.
const app = require("./app");

// Define a porta onde o servidor será executado.
const PORT = 3000;

// Inicia o servidor.
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});