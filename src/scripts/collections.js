const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Author = require("../models/author.js");
const Usuario = require("../models/user.js");
const Book = require("../models/book.js");
const Loan = require("../models/loan.js");

dotenv.config();

async function resetCollections() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Conectado ao MongoDB");

    // Deleta todas as coleções, se existirem
    await Promise.all([
      Author.deleteMany({}),
      Usuario.deleteMany({}),
      Book.deleteMany({}),
      Loan.deleteMany({})
    ]);

    console.log("🗑️  Todas as coleções foram limpas!");
    console.log("📦 Estrutura recriada (coleções vazias).");

    mongoose.connection.close();
    console.log("🔒 Conexão encerrada com sucesso.");
  } catch (error) {
    console.error("❌ Erro ao resetar as coleções:", error);
    process.exit(1);
  }
}

resetCollections();
