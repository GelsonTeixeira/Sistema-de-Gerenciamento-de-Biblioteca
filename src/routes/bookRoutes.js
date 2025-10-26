const express = require("express");
const { cadastrarBooks, buscarBooks } = require("../controllers/bookController.js");

const router = express.Router();

router.post("/", cadastrarBooks);
router.get("/", buscarBooks);

module.exports = router;