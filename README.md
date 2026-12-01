# API de Biblioteca

API REST simples desenvolvida com Node.js e Express, com testes automatizados usando Jest e Supertest.

## Requisitos

- Node.js (versão LTS)
- npm

## Instalação

```bash
npm install
```

## Executar localmente

```bash
npm start
```

A API ficará disponível em `http://localhost:3000`.

## Rotas

| Método | Rota | Descrição |
|---|---|---|
| GET | `/livros` | Lista os livros cadastrados |
| POST | `/livros` | Cadastra um livro (JSON com `titulo` e `autor`) |
| DELETE | `/livros/:id` | Remove um livro pelo ID |

Exemplo de corpo para `POST /livros`:

```json
{
  "titulo": "Dom Casmurro",
  "autor": "Machado de Assis"
}
```

## Testes automatizados

```bash
npm test
npm run test:coverage
```

## Validar antes do deploy

```bash
npm run build
```

Como este projeto é uma API Node.js (não um frontend), o comando `build` valida os arquivos e a exportação da aplicação Express necessários para publicação. Ele não gera uma pasta `dist`.

## Deploy na Vercel

1. Envie o projeto para um repositório GitHub.
2. Na Vercel, importe esse repositório.
3. Mantenha o preset como `Other`/detecção automática e não informe uma pasta de saída `dist`.
4. A Vercel utilizará `api/index.js` como função serverless e `vercel.json` encaminhará as requisições para ela.
5. Após o deploy, teste `https://SEU-PROJETO.vercel.app/livros`.

Não é necessário configurar variáveis de ambiente para esta versão da API.

## Observação

Os dados ficam armazenados em memória. Portanto, são temporários e podem ser reiniciados quando a função serverless for recriada. Este projeto é adequado para demonstração e atividade acadêmica, mas não é um armazenamento persistente para produção.
