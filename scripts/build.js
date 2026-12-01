const fs = require('fs');
const path = require('path');

const requiredFiles = ['src/app.js', 'api/index.js', 'vercel.json'];
const missingFiles = requiredFiles.filter((file) =>
  !fs.existsSync(path.join(__dirname, '..', file))
);

if (missingFiles.length > 0) {
  console.error('Build falhou. Arquivos ausentes:', missingFiles.join(', '));
  process.exit(1);
}

const app = require('../src/app');
if (typeof app !== 'function') {
  console.error('Build falhou. src/app.js não exporta uma aplicação Express válida.');
  process.exit(1);
}

console.log('Build concluído: estrutura da API validada para deploy na Vercel.');
