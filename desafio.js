const express = require("express")
const app = express()

app.use(express.json())

const usuarios = [
  { id: 1, nome: "Ana", email: "ana@email.com" },
  { id: 2, nome: "Carlos", email: "carlos@email.com" }
];

app.get("/api/usuarios", (req, res) => {
    res.json(usuarios)
})

app.get("/api/usuarios/:id", (req, res) => {
    const id = Number(req.params.id)

    const usuario = usuarios.find((usuario) => usuario.id === id)

    if (!usuario) {
        return res.status(404).json( {erro: "Usuário não encontrado"} )
    }

    res.json(usuario)
})

app.post("/api/usuarios", (req, res) => {
    const novoUsuario = {
        id: usuarios.length + 1,
        nome: req.body.nome,
        email: req.body.email
    }

    if (!req.body.nome || !req.body.email) {
        res.status(400).json( {erro: "Nome e Email são obrigatórios"} )
    } else {
        usuarios.push(novoUsuario)
        
    }

    res.status(201).json(novoUsuario)
})

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000")
})