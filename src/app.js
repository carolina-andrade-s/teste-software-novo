const express = require('express');
const pagina = require('./pagina');
const app = express();

app.use(express.json());

let catalogoDeLivros = [
  {
    id: 1,
    titulo: 'O Senhor dos Anéis',
    autor: 'J.R.R. Tolkien'
  }
];

// Página inicial
app.get('/', (req, res) => {
  res.status(200).type('html').send(pagina);
});

// Listar livros
app.get('/livros', (req, res) => {
  res.status(200).json(catalogoDeLivros);
});

// Adicionar livro
app.post('/livros', (req, res) => {
  const { titulo, autor } = req.body;

  if (!titulo || !autor) {
    return res.status(400).json({
      erro: 'Título e autor são campos obrigatórios.'
    });
  }

  const novoLivro = {
    id: catalogoDeLivros.length + 1,
    titulo,
    autor
  };

  catalogoDeLivros.push(novoLivro);

  res.status(201).json(novoLivro);
});

// Remover livro
app.delete('/livros/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = catalogoDeLivros.findIndex(livro => livro.id === id);

  if (index === -1) {
    return res.status(404).json({
      erro: 'Livro não encontrado.'
    });
  }

  catalogoDeLivros.splice(index, 1);

  res.status(200).json({
    mensagem: 'Livro removido com sucesso.'
  });
});

// Limpar catálogo antes de cada teste
app.limparCatalogo = () => {
  catalogoDeLivros = [];
};

module.exports = app;