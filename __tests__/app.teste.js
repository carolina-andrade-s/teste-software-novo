const request = require('supertest');
const app = require('../src/app');

beforeEach(() => {
  app.limparCatalogo();
});

describe('Testes da API de Biblioteca', () => {

  test('Deve exibir a página inicial', async () => {
    const resposta = await request(app).get('/');

    expect(resposta.status).toBe(200);
    expect(resposta.headers['content-type']).toMatch(/html/);
  });

  test('Deve listar uma lista vazia de livros', async () => {
    const resposta = await request(app).get('/livros');

    expect(resposta.status).toBe(200);
    expect(resposta.body).toEqual([]);
  });

  test('Deve cadastrar um livro', async () => {
    const resposta = await request(app)
      .post('/livros')
      .send({
        titulo: 'Dom Casmurro',
        autor: 'Machado de Assis'
      });

    expect(resposta.status).toBe(201);
    expect(resposta.body).toHaveProperty('id');
    expect(resposta.body.titulo).toBe('Dom Casmurro');
  });

  test('Não deve cadastrar livro sem título', async () => {
    const resposta = await request(app)
      .post('/livros')
      .send({
        autor: 'Machado de Assis'
      });

    expect(resposta.status).toBe(400);
    expect(resposta.body.erro).toBe(
      'Título e autor são campos obrigatórios.'
    );
  });

  test('Deve remover um livro existente', async () => {
    await request(app)
      .post('/livros')
      .send({
        titulo: 'Dom Casmurro',
        autor: 'Machado de Assis'
      });

    const resposta = await request(app).delete('/livros/1');

    expect(resposta.status).toBe(200);
    expect(resposta.body.mensagem).toBe(
      'Livro removido com sucesso.'
    );
  });

  test('Deve retornar erro ao remover livro inexistente', async () => {
    const resposta = await request(app).delete('/livros/999');

    expect(resposta.status).toBe(404);
    expect(resposta.body.erro).toBe('Livro não encontrado.');
  });

});