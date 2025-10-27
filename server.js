const express = require("express");
const dotenv = require("dotenv");
const {conexaoDB} = require("./src/config/database.js");
const authorRoutes = require("./src/routes/authorRoutes.js")
const userRoutes = require("./src/routes/userRoutes.js")
const bookRoutes = require("./src/routes/bookRoutes.js");
const loanRoutes = require("./src/routes/loanRoutes.js");

dotenv.config()

const app = express()

app.use(express.json())

const PORT = process.env.PORT || 3000

conexaoDB()

app.use("/authors", authorRoutes)
app.use("/users", userRoutes)
app.use("/books", bookRoutes);
app.use("/loans", loanRoutes);

app.get("/", (req, res) => {
    res.send("API da biblioteca funcionado!")
})

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
})

