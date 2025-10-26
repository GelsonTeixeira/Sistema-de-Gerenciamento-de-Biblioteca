const mongoose = require("mongoose")

const usuarioSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        unique: true
    },
    birthDate:{
        type: Date,
        required: true,
    },
    sex:{
        type: String,
        required: true
    },
    address:{
        type: String,
        required: true
    }
})

const Usuario = mongoose.model("Usuario", usuarioSchema)

module.exports = Usuario