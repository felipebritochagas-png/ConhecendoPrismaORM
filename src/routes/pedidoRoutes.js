const express = require("express");

const route = express.Router();

const { listar, cadastrar, buscarporId, atualizar, editarParcial, deletar } = require("../controllers/pedidoController.js");

route.get("/", listar );
route.get("/:id", buscarporId);
route.post("/", cadastrar);
route.patch("/:id", editarParcial);
route.delete("/:id", deletar);

module.exports = route;