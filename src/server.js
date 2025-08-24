import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// Rotas Carro
app.post("/carros", async (req, res) => {
  const { modelo, marca, ano } = req.body;
  const carro = await prisma.carro.create({ data: { modelo, marca, ano } });
  res.json(carro);
});

app.get("/carros", async (req, res) => {
  const carros = await prisma.carro.findMany();
  res.json(carros);
});

app.get("/carros/:id", async (req, res) => {
  const carro = await prisma.carro.findUnique({ where: { id: Number(req.params.id) } });
  res.json(carro);
});

app.put("/carros/:id", async (req, res) => {
  const { modelo, marca, ano } = req.body;
  const carro = await prisma.carro.update({
    where: { id: Number(req.params.id) },
    data: { modelo, marca, ano },
  });
  res.json(carro);
});

app.delete("/carros/:id", async (req, res) => {
  await prisma.carro.delete({ where: { id: Number(req.params.id) } });
  res.json({ message: "Carro removido" });
});

// Rotas Pessoa
app.post("/pessoas", async (req, res) => {
  const { nome, email } = req.body;
  const pessoa = await prisma.pessoa.create({ data: { nome, email } });
  res.json(pessoa);
});

app.get("/pessoas", async (req, res) => {
  const pessoas = await prisma.pessoa.findMany();
  res.json(pessoas);
});

// Associação Pessoa x Carro
app.post("/associar", async (req, res) => {
  const { pessoaId, carroId } = req.body;
  const associacao = await prisma.pessoaPorCarro.create({
    data: { pessoaId, carroId }
  });
  res.json(associacao);
});

app.get("/associacoes", async (req, res) => {
  const associacoes = await prisma.pessoaPorCarro.findMany({
    include: { pessoa: true, carro: true }
  });
  res.json(associacoes);
});

app.delete("/associacoes/:id", async (req, res) => {
  await prisma.pessoaPorCarro.delete({ where: { id: Number(req.params.id) } });
  res.json({ message: "Associação removida" });
});

app.listen(3000, () => console.log("Servidor rodando na porta 3000 🚀"));