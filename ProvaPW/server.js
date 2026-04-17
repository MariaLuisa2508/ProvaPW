import express from "express";

const app = express();
const porta = 8000;

app.use(express.json());

const personagens = [
    { id: 1, nome: "Mickey Mouse", categoria: "Clássico" },
    { id: 2, nome: "Minnie Mouse", categoria: "Clássico" },
    { id: 3, nome: "Pato Donald", categoria: "Clássico" },
    { id: 4, nome: "Pateta", categoria: "Clássico" },
    { id: 5, nome: "Pluto", categoria: "Clássico" },
    { id: 6, nome: "Branca de Neve", categoria: "Princesa" },
    { id: 7, nome: "Cinderela", categoria: "Princesa" },
    { id: 8, nome: "Aurora", categoria: "Princesa" },
    { id: 9, nome: "Ariel", categoria: "Princesa" },
    { id: 10, nome: "Bela", categoria: "Princesa" },
    { id: 11, nome: "Jasmine", categoria: "Princesa" },
    { id: 12, nome: "Pocahontas", categoria: "Princesa" },
    { id: 13, nome: "Mulan", categoria: "Princesa" },
    { id: 14, nome: "Tiana", categoria: "Princesa" },
    { id: 15, nome: "Rapunzel", categoria: "Princesa" },
    { id: 16, nome: "Merida", categoria: "Princesa" },
    { id: 17, nome: "Moana", categoria: "Princesa" },
    { id: 18, nome: "Elsa", categoria: "Princesa" },
    { id: 19, nome: "Anna", categoria: "Princesa" },
    { id: 20, nome: "Simba", categoria: "Clássico" },
    { id: 21, nome: "Nala", categoria: "Clássico" },
    { id: 22, nome: "Scar", categoria: "Vilão" },
    { id: 23, nome: "Aladdin", categoria: "Herói" },
    { id: 24, nome: "Gênio", categoria: "Clássico" },
    { id: 25, nome: "Jafar", categoria: "Vilão" },
    { id: 26, nome: "Peter Pan", categoria: "Clássico" },
    { id: 27, nome: "Capitão Gancho", categoria: "Vilão" },
    { id: 28, nome: "Wendy", categoria: "Clássico" },
    { id: 29, nome: "Tarzan", categoria: "Herói" },
    { id: 30, nome: "Jane", categoria: "Clássico" },
    { id: 31, nome: "Hércules", categoria: "Herói" },
    { id: 32, nome: "Megara", categoria: "Clássico" },
    { id: 33, nome: "Hades", categoria: "Vilão" },
    { id: 34, nome: "Lilo", categoria: "Clássico" },
    { id: 35, nome: "Stitch", categoria: "Clássico" },
    { id: 36, nome: "Olaf", categoria: "Clássico" },
    { id: 37, nome: "Kristoff", categoria: "Clássico" },
    { id: 38, nome: "Sven", categoria: "Clássico" },
    { id: 39, nome: "Malévola", categoria: "Vilão" },
    { id: 40, nome: "Cruella de Vil", categoria: "Vilão" }
];

app.get("/", (req, res) => {
    res.send("<h1>API rodando!</h1>");
});

app.get("/personagens/busca", (req, res) => {
    const nome = req.query.nome?.toLowerCase() || "";
    const categoria = req.query.categoria?.toLowerCase() || "";

    const resultado = personagens.filter(p =>
        p.nome.toLowerCase().includes(nome) &&
        p.categoria.toLowerCase().includes(categoria)
    );

    res.status(200).json(resultado);
});

app.get("/personagens/categoria/:categoria", (req, res) => {
    const categoria = req.params.categoria.toLowerCase();

    const resultado = personagens.filter(p =>
        p.categoria.toLowerCase() === categoria
    );

    if (resultado.length === 0) {
        return res.status(404).json({
            mensagem: "Nenhum personagem encontrado nessa categoria"
        });
    }

    res.status(200).json(resultado);
});

app.get("/personagens", (req, res) => {
    res.status(200).json(personagens);
});

app.get("/personagens/:id", (req, res) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({
            mensagem: "ID inválido!"
        });
    }

    const personagem = personagens.find(p => p.id === id);

    if (!personagem) {
        return res.status(404).json({
            mensagem: "Personagem não localizado!"
        });
    }

    res.status(200).json(personagem);
});

app.listen(porta, () => {
    console.log(`Servidor rodando: http://127.0.0.1:${porta}`);
});