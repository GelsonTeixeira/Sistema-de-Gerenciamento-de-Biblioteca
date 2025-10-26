const mongoose = require("mongoose")

const authorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true // impede nomes duplicados
  },
  birthDate: {
    type: Date,
    required: true
  },
  sex: {
    type: String,
    required: true
  },
  writingGenre: {
    type: String,
    required: true,
    enum: ["Novel", "Poetry", "Fantasy", "Fiction", "Mystery", "Suspense"] // só aceita esses valores
  }

})

const Author = mongoose.model("Author", authorSchema)

module.exports = Author