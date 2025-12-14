const express = require("express");
const app = express();

//Permite JSON
app.use(express.json());

//ROTAS DE ALUNOS
const alunosRoutes = require ("./routes/alunosRoutes");
app.use("/alunos", alunosRoutes);

app.get("/", (req, res) => {
res.json({ mensagem: "API Express funcionando!"});
});

app.listen(3000, () => {
console.log("Servidor rodando em http://localhost:3000");
});
