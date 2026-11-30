# Portfólio do Eric

Site estático (HTML, CSS e JavaScript). Sem build e sem dependências.

## Estrutura
```
index.html         redireciona para public/ (útil ao testar com Python)
public/            o site (é isto que vai para a internet)
  index.html
  css/style.css
  js/main.js
server.js          servidor local (só para testar no computador)
package.json       comando npm start
vercel.json        configuração da Vercel
iniciar.bat        atalho para Windows (dois cliques)
```

## Rodar no computador
Com Node.js instalado, na pasta do projeto:
```
npm start
```
Abra http://localhost:3000 e use Ctrl + C para parar.

Sem Node, mas com Python: `iniciar.bat` (Windows) ou, dentro da pasta `public`:
```
python -m http.server 3000 --bind 127.0.0.1
```

## Subir para o GitHub
Crie um repositório vazio no GitHub (sem README) e rode na pasta do projeto:
```
git init
git add .
git commit -m "Portfólio do Eric"
git branch -M main
git remote add origin https://github.com/Ericferdev/eric-portfolio.git
git push -u origin main
```

## Publicar na Vercel
1. Em vercel.com, clique em **Add New > Project** e importe o repositório.
2. Não mude nada: o `vercel.json` já aponta a pasta `public`.
3. Clique em **Deploy**. A cada `git push`, o site atualiza sozinho.

## Publicar na Render
1. **New > Static Site** e escolha o repositório.
2. Build Command: vazio. Publish Directory: `public`.
3. **Create Static Site**.

## Editar depois
- Projetos: `class="proj"` em `public/index.html`. Cartões com `hidden` são modelos; remova `hidden` para mostrar.
- Certificados: lista `C` em `public/js/main.js`.
- Link do código da Prospect: botão "ver o código do site" em `public/index.html` (hoje `href="#"`).
