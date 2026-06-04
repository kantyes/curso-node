const http = require("http");

const servidor = http.createServer((req, res) => {
  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bem-vindo");
    return;
  }

  if (req.url === "/api/usuarios" && req.method === "GET") {
    const usuarios = [
      { id: 1, nome: "Ana" },
      { id: 2, nome: "Carlos" },
      { id: 3, nome: "Beatriz" }
    ];

    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(usuarios));
    return;
  }

  if (req.url === "/api/status" && req.method === "GET") {
    const status = { online: true };

    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(status));
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ erro: "Rota não encontrada" }));
});

servidor.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});