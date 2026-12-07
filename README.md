# clone-tabnews-ia

Implementação do https://tabnews.com.br para o https://curso.dev utilizando agentes de IA

## Testes

Execute `npm test` para gerar a build de produção e verificar a página inicial e
uma rota inexistente. O servidor de teste é iniciado em uma porta disponível e
encerrado ao final da execução.

## Pré-commit

Após `npm install`, o Husky instala o hook de pré-commit. O lint-staged executa
ESLint e Prettier nos arquivos preparados, aplicando correções automáticas e
bloqueando o commit se houver erros. O lint-staged requer Node.js 20.17 ou superior.

## Pull requests

O GitHub Actions executa `npm run lint`, `npm run format:check` e `npm test` em
checks independentes nos pull requests.
