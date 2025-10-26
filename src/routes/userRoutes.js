const express = require("express")
const { cadastrarUsuario, buscarUsuario} = require("../controllers/userController.js")

const router = express.Router()

router.post("/", cadastrarUsuario)
router.get("/", buscarUsuario)

module.exports = router