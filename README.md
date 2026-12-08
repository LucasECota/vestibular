# 📚 Vestibular UEMG

[![CI](https://github.com/LucasECota/vestibular/actions/workflows/ci.yml/badge.svg)](https://github.com/LucasECota/vestibular/actions/workflows/ci.yml)
[![Deploy](https://github.com/LucasECota/vestibular/actions/workflows/deploy.yml/badge.svg)](https://github.com/LucasECota/vestibular/actions/workflows/deploy.yml)

Plataforma de estudo gamificada, pensada primeiro para o celular, criada para uma estudante real que
vai prestar Engenharia Ambiental na UEMG (campus João Monlevade). O site monta um plano de estudos de
9 semanas, ensina o conteúdo, cobra com questões e mostra o desempenho para quem está acompanhando.

**No ar:** https://lucasecota.github.io/vestibular/ (acesso com login)

<p align="center">
  <img src="docs/navegacao.gif" alt="Navegação pelo site: início, tarefa do dia, questões, correção, subida de nível e plano de estudo" width="320">
</p>

<p align="center"><a href="docs/navegacao.mp4">▶ Ver o vídeo em MP4</a></p>

> Os prints e o vídeo usam uma conta de demonstração, com nome e progresso fictícios.

## Telas

| Início | Aula da tarefa | Questões |
|:---:|:---:|:---:|
| <img src="docs/prints/01-inicio.png" width="240" alt="Tela inicial com nível, sequência de dias e tarefas de hoje"> | <img src="docs/prints/02-tarefa-aula.png" width="240" alt="Aula dentro da tarefa do dia"> | <img src="docs/prints/03-tarefa-questoes.png" width="240" alt="Questões com etiqueta de dificuldade"> |

| Correção | Subida de nível | Plano de estudo |
|:---:|:---:|:---:|
| <img src="docs/prints/06-resultado.png" width="240" alt="Gabarito comentado e resultado da tarefa"> | <img src="docs/prints/12-subiu-de-nivel.png" width="240" alt="Comemoração ao subir de nível"> | <img src="docs/prints/04-plano.png" width="240" alt="Plano de estudo dia a dia"> |

| Banco de questões | Disciplinas | Acompanhamento |
|:---:|:---:|:---:|
| <img src="docs/prints/05-banco-de-questoes.png" width="240" alt="Questões de provas anteriores com filtros"> | <img src="docs/prints/07-disciplinas.png" width="240" alt="Progresso por disciplina"> | <img src="docs/prints/11-acompanhamento.png" width="240" alt="Painel do administrador com o desempenho"> |

<details>
<summary>Mais telas: login, caderno de dúvidas e guia</summary>

| Login | Dúvidas | Guia |
|:---:|:---:|:---:|
| <img src="docs/prints/10-login.png" width="240" alt="Tela de login"> | <img src="docs/prints/08-duvidas.png" width="240" alt="Caderno de dúvidas"> | <img src="docs/prints/09-guia.png" width="240" alt="Guia sobre a prova e a redação"> |

</details>

## Funcionalidades

- **Plano de estudo automático:** 84 tarefas, de segunda a sexta, até a data prevista da prova.
- **Aulas curtas dentro da tarefa**, com tabelas, fórmulas e figuras.
- **Cerca de 900 questões autorais** no estilo da prova, mais **139 questões oficiais** (2022 a 2024),
  todas com gabarito comentado.
- **Níveis de dificuldade:** a partir da segunda semana, cada tarefa tem 5 fáceis, 5 médias e 2 difíceis.
- **Revisão espaçada:** o que foi errado volta depois de 1, 3, 7 e 14 dias.
- **Gamificação:** XP, níveis, sequência de dias e comemoração ao subir de nível.
- **Caderno de dúvidas** para levar a quem está ajudando.
- **Acompanhamento:** o administrador vê dias estudados, acertos por disciplina e dúvidas.
- **Sem perder progresso se a conexão cair:** tudo é salvo no aparelho e sincronizado quando ela volta.

## Tecnologias

| Área | Ferramentas |
|---|---|
| Interface | React 19, TypeScript, React Router, Tailwind CSS 4 |
| Fórmulas | KaTeX |
| Build | Vite |
| Dados e login | Supabase (autenticação, PostgreSQL e Row Level Security) |
| Testes e qualidade | Vitest, Testing Library, oxlint |
| Importação de provas | Python e PyMuPDF |
| Entrega | GitHub Actions e GitHub Pages |

## Decisões de projeto

- **Local primeiro, nuvem depois.** O estado é gravado no `localStorage`, separado por usuário, e
  enviado ao Supabase com espera e nova tentativa. Na volta, os dois lados são mesclados.
- **Segurança no banco.** A chave usada no site é pública por natureza; quem protege os dados são as
  regras de acesso (RLS): cada pessoa só lê e grava o próprio progresso, e só o administrador lê o dos
  alunos.
- **Conteúdo como código.** Aulas e questões são dados tipados, então os testes funcionam como controle
  de qualidade: a explicação precisa citar a letra do gabarito, cada tarefa precisa respeitar a divisão
  por dificuldade e não pode haver questão repetida.
- **Importador de provas.** Um script lê os PDFs oficiais (inclusive os de duas colunas), separa
  enunciados, alternativas e figuras e cruza com o gabarito.

## Desenvolvimento com IA

O projeto foi construído com o [Claude Code](https://claude.com/claude-code). Além do código, usei
subagentes definidos em [`.claude/agents/`](.claude/agents): um **elaborador** escreve questões em
paralelo e um **revisor** resolve cada uma antes de olhar o gabarito. As checagens automáticas validam o
resultado.

## Como rodar

Requer Node.js 24.

```bash
npm install
```

```bash
npm run dev
```

Outros comandos:

```bash
npm run check          # lint, tipos, testes e build (o mesmo que o CI roda)
npm run test:scripts   # testes do importador de provas
```

### Login e banco (Supabase)

1. Crie um projeto no Supabase e, em `Authentication > Users`, os usuários com os e-mails usados em
   `supabase/schema.sql` (marque *Auto Confirm User*). Desligue o cadastro de novos usuários.
2. Rode `supabase/schema.sql` no `SQL Editor`. Ele cria as tabelas, as regras de acesso e os perfis.
3. Coloque a URL e a chave *publishable* do seu projeto em `src/cloud/supabaseApi.ts`. **Nunca**
   coloque a chave `secret` ou `service_role` no código nem no repositório.

## Material das provas

As questões oficiais são das provas do vestibular da UEMG e pertencem à instituição; aqui são usadas
para estudo. Os PDFs ficam em `pdfs/` e não são versionados. Este é um projeto pessoal, sem vínculo com
a UEMG.
