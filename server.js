const express = require("express");

const app = express();

app.use(express.json());

const PORT = 5000;

const articles = [
    {
        id: 1,
        titre: "Ordinateur portable",
        prix: 350000
    },
    {
        id: 2,
        titre: "Téléphone",
        prix: 120000
    }
];

// GET : récupérer tous les articles
app.get("/api/articles", (req, res) => {
    res.status(200).json(articles);
});

// POST : ajouter un article
app.post("/api/articles", (req, res) => {
    const nouvelArticle = {
        id: articles.length + 1,
        titre: req.body.titre,
        prix: req.body.prix
    };

    articles.push(nouvelArticle);

    res.status(201).json({
        message: "Article ajouté avec succès",
        article: nouvelArticle
    });
});

app.listen(PORT, () => {
    console.log(`Serveur lancé sur le port ${PORT}`);
});

