const express = require('express');
const app = express();
const db = require('./db/conn');
const enderecosRoutes = require('./routes/enderecosRoutes');

// Configurações
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

// Rotas
app.use('/enderecos', enderecosRoutes);

// Sincronizar banco e rodar
db.sync().then(() => {
    app.listen(3000, () => {
        console.log('Servidor rodando em http://localhost:3000/enderecos');
    });
}).catch(err => console.log(err));
