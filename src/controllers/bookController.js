const Book = require("../models/book.js");
const Author = require("../models/author.js");


const cadastrarBooks = async (req, res) => {
  try {
    const { title, synopsis, year, author } = req.body;

    const existingAuthor = await Author.findById(author);
    if (!existingAuthor) {
      return res.status(404).json({ message: "Autor não encontrado!" });
    }

    const newBook = new Book({
      title,
      synopsis,
      year,
      author
    });

    await newBook.save();
    res.status(201).json({ message: "Livro cadastrado com sucesso!", book: newBook });
  } catch (error) {
    console.error("Erro ao cadastrar livro:", error);
    res.status(500).json({ message: "Erro ao cadastrar livro", error });
  }
};


const buscarBooks = async (req, res) => {
  try {
    const books = await Book.find().populate("author", "name");
    res.status(200).json(books);
  } catch (error) {
    console.error("Erro ao buscar livros:", error);
    res.status(500).json({ message: "Erro ao buscar livros", error });
  }
};

module.exports = { cadastrarBooks, buscarBooks };
