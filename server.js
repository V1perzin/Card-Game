const express = require('express');
const path = require('path');
const db = require('./database');

const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', (req, res) => {
    db.all("SELECT * FROM cards", [], (err, rows) => {
        if (err) {
            return res.status(500).send("Erro no banco");
        }
        res.render('index', { cards: rows });
    });
});

app.get('/new', (req, res) => {
    res.render('new');
});

app.post('/new', (req, res) => {
    const { name, game, rarity, price } = req.body;

    db.run(
        "INSERT INTO cards (name, game, rarity, price) VALUES (?, ?, ?, ?)",
        [name, game, rarity, price],
        (err) => {
            if (err) {
                return res.status(500).send("Erro ao salvar");
            }
            res.redirect('/');
        }
    );
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
