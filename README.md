# clone-tabnews-ia

Implementação do https://tabnews.com.br para o https://curso.dev utilizando agentes de IA

## Banco de dados local

O PostgreSQL 19.0 roda em Docker via `infra/docker-compose.yml`, com as
credenciais definidas em `.env.development`:

```bash
npm run docker:up    # sobe o Postgres em background
npm run docker:down  # para e remove o container
```

A aplicação acessa o banco em `localhost:5432` usando `POSTGRES_USER`,
`POSTGRES_PASSWORD` e `POSTGRES_DB` do `.env.development`. O container não usa
volume persistente: os dados são descartados quando o container é removido.

Quando `DATABASE_URL` estiver definida (por exemplo, no preview da Vercel), ela
tem prioridade sobre as credenciais separadas. Nesse caso o SSL é habilitado por
padrão; use `sslmode=disable` ou `DATABASE_SSL=false` para desabilitar, e
`POSTGRES_SSL=true` para habilitar SSL com as credenciais separadas.

## Testes

Com o banco local rodando (`npm run docker:up`), execute `npm test` para gerar a
build de produção e verificar a página inicial, uma rota inexistente e a rota
`/api/v1/status`. Os testes E2E acessam o servidor e o banco de verdade. O
servidor de teste é iniciado em uma porta disponível e encerrado ao final da
execução.

A rota `GET /api/v1/status` retorna a data/hora atual (`updated_at`) e os dados
do banco em `dependencies.database`: `version`, `max_connections` e
`opened_connections`.

## Pré-commit

Após `npm install`, o Husky instala o hook de pré-commit. O lint-staged executa
ESLint e Prettier nos arquivos preparados, aplicando correções automáticas e
bloqueando o commit se houver erros. O lint-staged requer Node.js 20.17 ou superior.

## Pull requests

O GitHub Actions executa `npm run lint`, `npm run format:check` e `npm test` em
checks independentes nos pull requests.
