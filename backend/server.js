const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

const DB_PATH = './db.json';

function loadDB() {
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
}

function saveDB(db) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf8');
}

app.get('/user/:id', (req, res) => {
  const db = loadDB();
  const user = db.users.find(u => u.id == req.params.id);
  res.json(user);
});

app.post('/deposit', (req, res) => {
  const { id, valor } = req.body;
  const db = loadDB();
  const user = db.users.find(u => u.id == id);
  user.saldo += Number(valor);
  saveDB(db);
  res.json({ msg: "Depósito realizado!", user });
});

app.post('/withdraw', (req, res) => {
  const { id, valor } = req.body;
  const db = loadDB();
  const user = db.users.find(u => u.id == id);

  if (user.saldo < valor) {
    return res.status(400).json({ msg: "Saldo insuficiente!" });
  }

  user.saldo -= Number(valor);
  saveDB(db);
  res.json({ msg: "Saque realizado!", user });
});

app.listen(3001, () => console.log("API rodando na porta 3001"));
