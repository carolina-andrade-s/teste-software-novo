// Página inicial (visual) da API de Biblioteca.
// Fica dentro de um arquivo .js para funcionar sem problemas na Vercel.
module.exports = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Biblioteca</title>
<style>
  *{box-sizing:border-box}
  body{font-family:system-ui,sans-serif;background:#f4f1ea;color:#2b2b2b;margin:0;padding:2rem 1rem}
  main{max-width:640px;margin:0 auto}
  h1{margin:0 0 .25rem}
  p.sub{margin:0 0 1.5rem;color:#666}
  form{display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:1.5rem}
  input{flex:1 1 180px;padding:.6rem;border:1px solid #bbb;border-radius:6px;font-size:1rem}
  button{padding:.6rem 1rem;border:0;border-radius:6px;background:#3b5b92;color:#fff;font-size:1rem;cursor:pointer}
  button.rm{background:#b3402f;padding:.35rem .7rem;font-size:.85rem}
  ul{list-style:none;padding:0;margin:0}
  li{background:#fff;border-radius:8px;padding:.8rem 1rem;margin-bottom:.6rem;display:flex;justify-content:space-between;align-items:center;box-shadow:0 1px 3px #0001}
  small{color:#777;display:block}
  #msg{color:#b3402f;min-height:1.2rem}
  footer{margin-top:2rem;font-size:.85rem;color:#777}
</style>
</head>
<body>
<main>
  <h1>📚 Biblioteca</h1>
  <p class="sub">API REST com Node.js, Express, Jest e Supertest</p>
  <form id="form">
    <input id="titulo" placeholder="Título">
    <input id="autor" placeholder="Autor">
    <button type="submit">Adicionar</button>
  </form>
  <div id="msg"></div>
  <ul id="lista"></ul>
  <footer>Endpoints: <code>GET /livros</code> · <code>POST /livros</code> · <code>DELETE /livros/:id</code></footer>
</main>
<script>
const lista = document.getElementById('lista');
const msg = document.getElementById('msg');

async function carregar() {
  const livros = await (await fetch('/livros')).json();
  lista.innerHTML = '';
  livros.forEach(l => {
    const li = document.createElement('li');
    const info = document.createElement('div');
    const t = document.createElement('strong');
    t.textContent = l.titulo;
    const a = document.createElement('small');
    a.textContent = l.autor;
    info.append(t, a);
    const b = document.createElement('button');
    b.className = 'rm';
    b.textContent = 'Remover';
    b.onclick = async () => { await fetch('/livros/' + l.id, { method: 'DELETE' }); carregar(); };
    li.append(info, b);
    lista.appendChild(li);
  });
}

document.getElementById('form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const titulo = document.getElementById('titulo').value;
  const autor = document.getElementById('autor').value;
  const r = await fetch('/livros', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titulo, autor })
  });
  const dados = await r.json();
  msg.textContent = r.ok ? '' : dados.erro;
  if (r.ok) e.target.reset();
  carregar();
});

carregar();
</script>
</body>
</html>`;
