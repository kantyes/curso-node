const http = require("http")

const servidor = http.createServer((req, res) => {
    res.writeHead(200, {"Content-Type": "text/html; charset=utf-8"})
    
    if (req.url === "/") {
        res.end("<h1>Página inicial</h1>")
    } else if (req.url === "/sobre") {
        res.end("<h1>Sobre Nós</h1>")
    } else {
        res.end("<h1>Página não encontrada</h1>")        
    }
})

servidor.listen(3000)