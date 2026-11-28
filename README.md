# sujeito-de-sorte

Repositório pessoal de Guilherme Aredes.

## Flash cards da P2 de Gestão

Este repositório também foi usado para estudar para a **P2 de Gestão do Ciclo de Vida da Aplicação** (UNIFAL-MG, 2026/2). Ele traz um site de flash cards, publicado pelo GitHub Pages, com dois baralhos:

- **Padrões e conceitos:** arquitetura de sistemas web, padrões de projeto, HTTP e REST, monólito e microsserviços, dados, segurança, testes, versionamento, CI/CD e refatoração com IA.
- **Usado no RetroGames:** como cada conceito aparece no [RetroGames](https://github.com/aredesog/RetroGame), o projeto da disciplina (camadas, códigos de erro, transação da compra, sessão por cookie, testes com Moq, sprint).

Como usar: escolha um baralho, filtre por tema se quiser, tente responder, vire o cartão e marque se acertou. Ao fim da rodada dá para revisar só os cartões errados. O progresso fica salvo no próprio navegador.

Atalhos: `Espaço` vira o cartão, `1` errei, `2` acertei, `←` e `→` navegam.

## Arquivos

| Arquivo | O que é |
| --- | --- |
| `index.html` | O site de flash cards (HTML, CSS e JavaScript, sem dependências) |
| `cards.js` | As perguntas e respostas dos dois baralhos; para acrescentar um cartão, copie um objeto e troque o texto |
| `.nojekyll` | Faz o GitHub Pages servir os arquivos como estão |
| `cancao.txt` | A canção que já estava no repositório |

## Publicar no GitHub Pages

1. Envie os arquivos para o GitHub (`git add .`, `git commit`, `git push`).
2. No repositório, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Source: Deploy from a branch**, branch **master** e pasta **/ (root)**, e clique em **Save**.
4. Em um ou dois minutos o site fica disponível em `https://aredesog.github.io/sujeito-de-sorte/`.

Para testar localmente, basta abrir o `index.html` no navegador.
