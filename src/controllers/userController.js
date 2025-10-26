const Usuario = require("../models/user.js")

const cadastrarUsuario = async (req, res) => {
    try {
    const { name, birthDate, sex, address } = req.body

    const existingUser = await Usuario.findOne({ name })
    if (existingUser) {
      return res.status(400).json({ message: "Usuário já cadastrado!" })
    }

    const novoUsuario = new Usuario({ name, birthDate, sex, address })
    await novoUsuario.save()

    res.status(201).json({ message: "Usuário cadastrado com sucesso!", user: novoUsuario })
  } catch (error) {
    res.status(500).json({ message: "Erro ao cadastrar usuário", error })
  }
}

const buscarUsuario = async (req, res) => {
  try {
    const Usuarios = await Usuario.find()
    res.status(200).json(Usuarios)
  } catch (error) {
     console.error("❌ Erro ao buscar usuários:", error) // 👈 adiciona isso
    res.status(500).json({ message: "Erro ao buscar usuários", error })
  }
}

module.exports = { cadastrarUsuario, buscarUsuario }