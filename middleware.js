const express = require("express")
const app = express()

app.use(express.json())

let produtos = [
  { id: 1, nome: "Notebook", preco: 3500 },
  { id: 2, nome: "Mouse", preco: 80 }
];

//midleware
app.use((req, res, next) => {
    console.log("passou pelo middleware!")
    next()
})

function verificarSenha(req, res, next) {
    const senha = req.headers.senha

    if (senha !== "123") {
        return res.status(401).json( {erro: "Acesso negado!"} )
    }

    next()
}

//GET de todos os produtos
app.get("/api/produtos", (req, res) => {
    res.json(produtos)
})

//GET de produtos por ID
app.get("/api/produtos/:id", (req, res) => {
    const id = Number(req.params.id)
    
    const produtoPorID = produtos.find((produto) => produto.id === id)

    if (!produtoPorID) {
        return res.status(404).json({error: "Produto não encontrado!"})
    } else {
        res.json(produtoPorID)
    }


})

//POST adiciona um novo produto
app.post("/api/produtos", verificarSenha ,(req, res) => {
    let proxID = produtos.length + 1
    const { nome, preco } = req.body
    
    if (!nome || !preco || preco <= 0) {
        return res.status(400).json({error: "É necessário informar nome e preço acima de R$ 0"})
    } 

    const criarProduto = {
        id: proxID,
        nome: nome,
        preco: preco
    }
    proxID++
           
    produtos.push(criarProduto)
    res.status(201).json(criarProduto)    
})

//PUT atualiza o dado de um produto
app.put("/api/produtos/:id", verificarSenha,(req, res) => {
    const id = Number(req.params.id)    
    const { nome, preco } = req.body

    const encontrarProduto = produtos.find((produto) => produto.id === id)

    if(!encontrarProduto) {
        return res.status(404).json({error: "Produto não encontrado!"})
    }  
    
    if (!nome || !preco || preco <= 0) {
        return res.status(400).json({error: "É necessário informar nome e preço acima de R$ 0"})
    } 
        
    encontrarProduto.nome = nome
    encontrarProduto.preco = preco    
    
    res.json(encontrarProduto)
})

app.delete("/api/produtos/:id", verificarSenha,(req, res) => {
    const id = Number(req.params.id)
    const encontrarProduto = produtos.some((produto) => produto.id === id)

    if(!encontrarProduto) {
        return res.status(404).json({error: "Produto não encontrado!"})
    }
    
    produtos = produtos.filter((produto) => produto.id !== id)

    res.status(204).send()
})

app.listen(3000, () => {
    console.log("API rodando na porta 3000")
})