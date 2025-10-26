const Author = require("../models/author.js")

const createAuthor = async (req, res) => {
  try {
    const { name, birthDate, sex, writingGenre } = req.body

    const existingAuthor = await Author.findOne({ name })
    if (existingAuthor) {
      return res.status(400).json({ message: "Autor já cadastrado!" })
    }

    const newAuthor = new Author({ name, birthDate, sex, writingGenre })
    await newAuthor.save()

    res.status(201).json({ message: "Autor cadastrado com sucesso!", author: newAuthor })
  } catch (error) {
    console.error("❌ Erro ao cadastrar autores:", error)
    res.status(500).json({ message: "Erro ao cadastrar autor", error })
  }
}

  const getAuthors = async (req, res) => {
  try {
    const authors = await Author.find()
    res.status(200).json(authors)
  } catch (error) {
    console.error("❌ Erro ao buscar autores:", error)
    res.status(500).json({ message: "Erro ao buscar autores", error })
  }
}


module.exports = {createAuthor, getAuthors}