# Portfólio Thiago Aguiar

React + TypeScript + Vite + Bun. Vidro e liquid glass em CSS puro, seções com lazy loading e CV em PDF gerado no navegador.

## Rodar
```bash
bun install
bun run dev      # http://localhost:5173
bun run build    # checa tipos e gera /dist
```

## O que editar
- `src/data.ts`: todo o conteúdo do site e do CV. **Troque `SITE.linkedin` pelo link real.**
- Domínio: o texto `thiagoaguiar.pages.dev` aparece em `index.html`, `public/robots.txt` e `public/sitemap.xml`. Substitua pelo domínio final (Ctrl+Shift+H no VS Code).

## GitHub
```bash
git init -b main
git add .
git commit -m "feat: portfólio inicial"
# crie um repositório vazio em github.com/new (sem README) e copie a URL:
git remote add origin https://github.com/SEU-USUARIO/thiago-portfolio.git
git push -u origin main
```

## Deploy no Cloudflare Pages
1. Cloudflare Dashboard > Workers & Pages > Create > Pages > Connect to Git.
2. Escolha o repositório. Framework: Vite (ou manual).
3. Build command: `bun run build`. Output directory: `dist`.
4. Variável de ambiente: `BUN_VERSION` = `1.2` (ou a sua versão).
5. Save and Deploy. Cada `git push` na `main` publica sozinho.
