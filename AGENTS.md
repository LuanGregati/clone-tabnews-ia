# AGENTS.md

## Visão geral do projeto

**clone-tabnews-ia** é a implementação do [TabNews](https://tabnews.com.br) proposta no
[curso.dev](https://curso.dev), desenvolvida com o auxílio de agentes de IA.

## Stack

- **Next.js** com **App Router**
- **React**
- **JavaScript / JSX**
- **ESLint** (flat config) com `eslint-config-next`
- **Prettier** para formatação de código
- **Vitest** para testes da aplicação
- **Husky** e **lint-staged** para verificar arquivos preparados antes do commit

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

## Diretrizes para agentes

- Mantenha o padrão **JavaScript/JSX**.
- Use o **App Router** do Next.js em `app/`.
- Siga a estrutura, nomenclatura e estilo já presentes no código.
- Preserve o idioma **pt-BR** na interface e nos textos.
- Atualize este arquivo quando a arquitetura ou a stack mudarem significativamente.
