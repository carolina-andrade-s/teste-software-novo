const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor da Biblioteca rodando na porta ${PORT}`);
});
