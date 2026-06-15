const express = require("express");
const router = express.Router();

// Importa o controller.
const empresaController = require("../controllers/empresaController");

// Rotas de empresas.
router.get("/", empresaController.buscarTodas);
router.get("/:id", empresaController.buscarPorId);
router.post("/", empresaController.criar);
router.put("/:id", empresaController.atualizar);
router.delete("/:id", empresaController.remover);

module.exports = router;