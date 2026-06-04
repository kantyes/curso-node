const express = require("express")
const app = express()

app.use(express.json())

let usuarios = [
  { id: 1, nome: "Ana", email: "ana@email.com" },
  { id: 2, nome: "Carlos", email: "carlos@email.com" }
]

//porta padrão que apresenta o projeto
app.get("/", (req, res) => {
    res.json( {mensagem: "API CRUD de usuários"} )
})

//READING
app.get("/api/usuarios", (req, res) => {
    res.json(usuarios)
})

//READING por ID
app.get("/api/usuarios/:id", (req, res) => {
    const id = Number(req.params.id)

    const usuarioPorID = usuarios.find((usuario) => usuario.id === id)

    if (!usuarioPorID) {
        return res.status(404).json({ erro: "Usuário não encontrado" })
    }

    res.json(usuarioPorID)
})

//CREATE criar usuários
app.post("/api/usuarios", (req, res) => {
    let proximoID = 3
    const { nome, email } = req.body
    const novoUsuario = {
        id: proximoID,
        nome,
        email
    }
    proximoID++

    if(!nome || !email) {
        return res.status(400).json({ erro: "Nome e Email são obrigatórios" })
    } else {
        usuarios.push(novoUsuario)
    }
    
    res.status(201).json(novoUsuario)
 })   

 //UPDATE (editar os usuários)
app.put("/api/usuarios/:id", (req, res) => {
    const id = Number(req.params.id)
    const { nome, email } = req.body

    const usuarioPorID = usuarios.find((usuario) => usuario.id === id)

    if (!usuarioPorID) {
        res.status(404).json( {erro: "Usuário não encontrado"} )
    }

    if (!nome || !email) {
        return res.status(400).json( {erro: "Nome e Email são obrigatórios"} )
    }

    usuarioPorID.nome = nome
    usuarioPorID.email = email

    res.json(usuarioPorID)
})

//DELETE (deletar usuário)
app.delete("/api/usuarios/:id", (req, res) => {
    const id = Number(req.params.id)

    const usuarioExiste = usuarios.some((usuario) => usuario.id === id)

    if (!usuarioExiste) {
        return res.status(404).json( {erro: "Usuário não encontrado"} )
    }

    usuarios = usuarios.filter((usuario) => usuario.id !== id)

    res.status(204).send()
})

app.listen(3000, () => {
    console.log("Servidor ativo na porta 3000")
})