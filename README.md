# Portfólio — Lucas Freitas Minneh

Front-end (HTML5, CSS3, Vanilla JS) + API (Node.js, Express, TypeScript estrito).

## Rodar localmente

```bash
cd backend
npm install
npm run dev        # http://localhost:3333  (site na raiz e API em /api/health)
```

Outros comandos: `npm run build` (gera `dist/`), `npm start` (roda o build), `npm run typecheck`.

**Front separado (opcional):** abra `frontend/` com o Live Server do VS Code (porta 5500) ou
dê duplo clique no `index.html`. O `app.js` encontra a API em `http://localhost:3333`.
Sem a API, o site usa dados de fallback e o rodapé mostra "API offline".

## Personalizar

| Quero... | Edite |
|---|---|
| Adicionar/editar projeto, skill ou formação | `backend/src/data/index.ts` (e `FALLBACK_*` em `frontend/js/app.js`) |
| Mudar cores, fontes, espaçamentos | variáveis em `:root` no topo de `frontend/css/style.css` |
| Novo botão de filtro | `index.html` (`data-filter`) + `categories` do projeto |
| Trocar a URL da API em produção | constante `API_BASE` em `app.js` e `CORS_ORIGIN` no servidor |
| Usar PostgreSQL/MySQL | instale `pg`/`mysql2`/Prisma e troque `getProjects`, `getSkills`, `getProfile` e `saveContactMessage` |

## Endpoints

`GET /api/health` · `GET /api/profile` · `GET /api/projects?tech=&status=&category=` ·
`GET /api/skills` · `POST /api/contact` (400 se inválido, 201 se salvo em `backend/storage/messages.json`)
