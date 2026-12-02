const express = require('express');
const jwt = require('jsonwebtoken');
const { Paciente } = require('./models');
const { verificaJWT, SEGREDO } = require('./middlewares/verificaJWT');

const app = express();
app.use(express.json());

const SEM_SENHA = { exclude: ['senha'] };

// ---------- Rotas públicas ----------

app.get('/', (req, res) => {
  res.json({ message: 'Bem-vindo à API da Clínica Médica!' });
});

// Cadastro
app.post('/pacientes', async (req, res) => {
  try {
    const { nome, idade, sexo, usuario, senha } = req.body;
    if (!nome || !usuario || !senha) {
      return res.status(400).json({ message: 'nome, usuario e senha são obrigatórios.' });
    }
    const existente = await Paciente.findOne({ where: { usuario } });
    if (existente) {
      return res.status(409).json({ message: 'Usuário já cadastrado.' });
    }
    const paciente = await Paciente.create({ nome, idade, sexo, usuario, senha });
    const { senha: _omitida, ...dados } = paciente.toJSON();
    res.status(201).json(dados);
  } catch (erro) {
    res.status(500).json({ message: 'Erro ao cadastrar paciente.', erro: erro.message });
  }
});

// Login
app.post('/login', async (req, res) => {
  try {
    const { usuario, senha } = req.body;
    const paciente = await Paciente.findOne({ where: { usuario } });

    // comparação simples de strings (conforme o enunciado)
    if (!paciente || paciente.senha !== senha) {
      return res.status(401).json({ auth: false, message: 'Usuário ou senha inválidos.' });
    }

    const token = jwt.sign({ id: paciente.id }, SEGREDO, { expiresIn: '1h' });
    res.json({ auth: true, token });
  } catch (erro) {
    res.status(500).json({ message: 'Erro ao realizar login.', erro: erro.message });
  }
});

// ---------- Rotas privadas ----------

app.get('/pacientes', verificaJWT, async (req, res) => {
  try {
    const pacientes = await Paciente.findAll({ attributes: SEM_SENHA });
    res.json(pacientes);
  } catch (erro) {
    res.status(500).json({ message: 'Erro ao listar pacientes.', erro: erro.message });
  }
});

app.get('/pacientes/:id', verificaJWT, async (req, res) => {
  try {
    const paciente = await Paciente.findByPk(req.params.id, { attributes: SEM_SENHA });
    if (!paciente) {
      return res.status(404).json({ message: 'Paciente não encontrado.' });
    }
    res.json(paciente);
  } catch (erro) {
    res.status(500).json({ message: 'Erro ao buscar paciente.', erro: erro.message });
  }
});

app.put('/pacientes/:id', verificaJWT, async (req, res) => {
  try {
    const paciente = await Paciente.findByPk(req.params.id);
    if (!paciente) {
      return res.status(404).json({ message: 'Paciente não encontrado.' });
    }
    const { nome, idade, sexo, usuario, senha } = req.body;
    await paciente.update({ nome, idade, sexo, usuario, senha });
    const { senha: _omitida, ...dados } = paciente.toJSON();
    res.json(dados);
  } catch (erro) {
    res.status(500).json({ message: 'Erro ao atualizar paciente.', erro: erro.message });
  }
});

app.delete('/pacientes/:id', verificaJWT, async (req, res) => {
  try {
    const paciente = await Paciente.findByPk(req.params.id);
    if (!paciente) {
      return res.status(404).json({ message: 'Paciente não encontrado.' });
    }
    await paciente.destroy();
    res.json({ message: 'Paciente removido com sucesso.' });
  } catch (erro) {
    res.status(500).json({ message: 'Erro ao remover paciente.', erro: erro.message });
  }
});

const PORTA = process.env.PORT || 3000;
app.listen(PORTA, () => console.log(`API da clínica rodando em http://localhost:${PORTA}`));
