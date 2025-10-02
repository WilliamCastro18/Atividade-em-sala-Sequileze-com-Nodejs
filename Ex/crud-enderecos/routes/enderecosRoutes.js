const express = require('express');
const router = express.Router();
const Endereco = require('../models/Endereco');
const { validaDadosEndereco } = require('../middlewares/enderecoMiddleware');

// Listar
router.get('/', async (req, res) => {
    const enderecos = await Endereco.findAll();
    res.render('enderecos', { enderecos });
});

// Formulário novo
router.get('/novo', (req, res) => {
    res.render('novo-endereco');
});

// Criar
router.post('/add', validaDadosEndereco, async (req, res) => {
    await Endereco.create(req.body);
    res.redirect('/enderecos');
});

// Formulário editar
router.get('/editar/:id', async (req, res) => {
    const endereco = await Endereco.findByPk(req.params.id);
    res.render('editar-endereco', { endereco });
});

// Atualizar
router.post('/editar/:id', validaDadosEndereco, async (req, res) => {
    await Endereco.update(req.body, { where: { id: req.params.id } });
    res.redirect('/enderecos');
});

// Deletar
router.post('/deletar/:id', async (req, res) => {
    await Endereco.destroy({ where: { id: req.params.id } });
    res.redirect('/enderecos');
});

module.exports = router;
