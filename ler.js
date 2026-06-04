const fs = require("fs")

const texto = fs.readFileSync("mensagem.txt", "utf8")

console.log(texto)