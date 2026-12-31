# AGENTS.md

## Visão geral do projeto

**clone-tabnews-ia** é a implementação do [TabNews](https://tabnews.com.br) proposta no
[curso.dev](https://curso.dev), desenvolvida com o auxílio de agentes de IA.

## Stack

- **Next.js** com **App Router**
- **React**
- **JavaScript / JSX**
- **ESLint** (flat config) com `eslint-config-next` e `@vitest/eslint-plugin`
- **Prettier** para formatação de código
- **Vitest** para testes da aplicação
- **Husky** e **lint-staged** para verificar arquivos preparados antes do commit
- **PostgreSQL 19.0** em Docker (`infra/docker-compose.yml`) para o banco
  local, com credenciais em `.env.development` e sem volume persistente

Consulte o `package.json` para as versões exatas das dependências.

## Scripts

| Comando                | Descrição                                         |
| ---------------------- | ------------------------------------------------- |
| `npm run dev`          | Inicia o servidor Next.js em modo desenvolvimento |
| `npm run build`        | Gera a build de produção                          |
| `npm run start`        | Sobe a build de produção                          |
| `npm test`             | Gera a build e testa a aplicação em produção      |
| `npm run lint`         | Executa o ESLint em todo o projeto                |
| `npm run format`       | Formata todos os arquivos com Prettier            |
| `npm run format:check` | Verifica a formatação sem alterar arquivos        |
| `npm run prepare`      | Instala os hooks do Husky                         |
| `npm run docker:up`    | Sobe o Postgres local em Docker                   |
| `npm run docker:down`  | Para e remove o container do Postgres             |

## Diretrizes para agentes

- Toda rota precisa de um teste E2E que acessa o servidor e o banco de verdade
  (sem mocks), rodando contra o PostgreSQL local do Docker. Suba o banco com
  `npm run docker:up` antes de executar os testes; no CI o job de testes sobe o
  banco antes do `npm test`.
- Mantenha o padrão **JavaScript/JSX**.
- Use o **App Router** do Next.js em `app/`.
- Siga a estrutura, nomenclatura e estilo já presentes no código.
- Preserve o idioma **pt-BR** na interface e nos textos.
- Siga o **GitHub Flow**: sempre parta de uma `main` atualizada
  (`git pull origin main`), crie uma branch para a alteração, abra um Pull Request
  e, após o merge, apague a branch local e a remota
  (`git branch -d <branch>` e `git push origin --delete <branch>`).
- Atualize este arquivo quando a arquitetura ou a stack mudarem significativamente.
