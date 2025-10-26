const express = require("express");
const { cadastrarLoan, buscarLoans, devolverBook } = require("../controllers/loanController.js");

const router = express.Router();

router.post("/", cadastrarLoan);
router.get("/", buscarLoans);
router.put("/devolver/:loanId", devolverBook);

module.exports = router;
