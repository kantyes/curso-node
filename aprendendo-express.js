const express = require("express")

const app = express()

const produtos = [
  { id: 1, nome: "Notebook", preco: 3500 },
  { id: 2, nome: "Mouse", preco: 80 },
  { id: 3, nome: "Teclado", preco: 150 }
];

app.get("/", (req, res) => {
    res.send("API de produtos")
})

app.get("/api/produtos", (req, res) => {
    res.json(produtos)
})

app.get("/api/status", (req, res) => {
    res.json({ online: true })
})

app.listen(3000, () => {
    console.log("servidor rodando na porta 3000")
})