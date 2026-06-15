const express = require("express");
const router = express.Router();

// Importa o controller.
const candidatoController = require("../controllers/candidatoController");

// Rotas de candidatos.
router.get("/", candidatoController.buscarTodos);
router.get("/:id", candidatoController.buscarPorId);
router.post("/", candidatoController.criar);
router.put("/:id", candidatoController.atualizar);
router.delete("/:id", candidatoController.remover);

module.exports = router;