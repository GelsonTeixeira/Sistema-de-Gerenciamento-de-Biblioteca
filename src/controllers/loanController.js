const Loan = require("../models/loan.js");
const Book = require("../models/book.js");
const Usuario = require("../models/user.js");

const cadastrarLoan = async (req, res) => {
  try {
    const { userId, bookId } = req.body;

    const user = await Usuario.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "Usuário não encontrado!" });
    }

 
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: "Livro não encontrado!" });
    }

    if (book.isAvailable) {
      const expectedReturnDate = new Date();
      expectedReturnDate.setDate(expectedReturnDate.getDate() + 3);

      const newLoan = new Loan({
        user: userId,
        book: bookId,
        loanDate: new Date(),
        returnDate: expectedReturnDate
      });

      await newLoan.save();

    
      book.isAvailable = false;
      book.expectedReturnDate = expectedReturnDate;
      await book.save();

      return res.status(201).json({ message: "Empréstimo realizado com sucesso!", loan: newLoan });
    }

  
    if (!book.isAvailable && book.expectedReturnDate < new Date()) {
      const expectedReturnDate = new Date();
      expectedReturnDate.setDate(expectedReturnDate.getDate() + 3);

      const newLoan = new Loan({
        user: userId,
        book: bookId,
        loanDate: new Date(),
        returnDate: expectedReturnDate
      });

      await newLoan.save();

      book.isAvailable = false;
      book.expectedReturnDate = expectedReturnDate;
      await book.save();

      return res.status(201).json({ message: "Empréstimo realizado (livro estava atrasado)!", loan: newLoan });
    }

    return res.status(400).json({ message: "Livro já emprestado e ainda dentro do prazo!" });

  } catch (error) {
    console.error("Erro ao realizar empréstimo:", error);
    res.status(500).json({ message: "Erro ao realizar empréstimo", error });
  }
};

const buscarLoans = async (req, res) => {
  try {
    const loans = await Loan.find()
      .populate("user", "name")
      .populate("book", "title");
    res.status(200).json(loans);
  } catch (error) {
    console.error("Erro ao buscar empréstimos:", error);
    res.status(500).json({ message: "Erro ao buscar empréstimos", error });
  }
};

const devolverBook = async (req, res) => {
  try {
    const { loanId } = req.params;

    const loan = await Loan.findById(loanId).populate("book");
    if (!loan) {
      return res.status(404).json({ message: "Empréstimo não encontrado!" });
    }

    loan.returnDate = new Date();
    await loan.save();

    const book = await Book.findById(loan.book._id);
    book.isAvailable = true;
    book.expectedReturnDate = null;
    await book.save();

    res.status(200).json({ message: "Livro devolvido com sucesso!", loan });
  } catch (error) {
    console.error("Erro ao devolver livro:", error);
    res.status(500).json({ message: "Erro ao devolver livro", error });
  }
};


module.exports = { cadastrarLoan, buscarLoans, devolverBook };
