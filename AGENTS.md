# AGENTS.md — guia para agentes de IA (e para quem os usa)

Leia este arquivo inteiro antes de mudar qualquer coisa. Ele vale para agentes de IA (Claude Code, Cursor, Codex etc.) e para as pessoas da diretoria que pedem mudanças a eles.

## O projeto

Site estático do **GEEU — Grupo de Escalada Esportiva da Unicamp**, grupo voluntário que funciona na FEF (Faculdade de Educação Física da Unicamp). Ele substitui a wiki antiga (geeu.org, MediaWiki). Feito com [Astro](https://astro.build), publicado no Netlify (plano gratuito) a partir de um repositório **público** no GitHub.

A diretoria muda todo ano e quase ninguém programa. Por isso o site precisa continuar simples: o conteúdo fica em `content/`, editável pelo [Pages CMS](https://pagescms.org) ou por um agente seguindo este guia.

**Fase 1 (atual):** página inicial (sobre, horários, como participar, FAQ, como ajudar, diretoria e contato, como chegar) e a página `/seguranca`.

**Fases futuras (NÃO implementadas):** login de membros (Google + código por e-mail), gestão de membros e formulário interno do semestre, provavelmente com Supabase + adaptador Netlify do Astro. **Não adicione nada disso a menos que peçam explicitamente.**

## Estrutura

```
content/site.json            links e valores que a diretoria muda (chaves abaixo)
content/home/*.md            seções da página inicial: sobre, horarios (texto abaixo dos horários), participar, faq, como-ajudar, como-chegar
content/seguranca.md         página /seguranca (manual de segurança)
src/layouts/Base.astro       estrutura HTML, menu, rodapé, CSS global (variáveis --bg --surface --fg --muted --accent --accent-contrast --border --radius)
src/pages/index.astro        página inicial (ids das seções: sobre, horarios, participar, faq, ajudar, diretoria, como-chegar)
src/pages/seguranca.astro    página /seguranca
src/components/Schedule.astro  busca a planilha de horários no navegador
src/components/CopyField.astro botão de copiar a chave PIX
src/lib/schedule.js          leitor do CSV e da tabela de horários (testes em schedule.test.js)
public/                      logo.svg, favicon.png
archive/wiki/                texto da wiki antiga (NÃO é publicado; só consulta)
.pages.yml                   configuração do Pages CMS
netlify.toml                 configuração de build do Netlify
```

Chaves de `content/site.json`: `formulario` (um só link para visitantes e membros; `""` = mostra "formulário fechado"), `termo`, `manual`, `planilhaHorarios`, `mensalidade`, `pixTipo`, `pixChave`, `emailDiretoria`, `emailMembros`, `mapa`, `diretoria` (lista de `{ "cargo", "nome" }`).

## Onde mudar o quê

| Quero mudar… | Onde |
| --- | --- |
| Horários de monitoria | **Na planilha do Google**, não no repositório. O site lê a planilha ao vivo, sem novo deploy. |
| Link da planilha de horários | `content/site.json` → `planilhaHorarios` |
| Abrir/fechar o formulário do semestre (visitantes e membros) | `content/site.json` → `formulario` (link para abrir, `""` para fechar) |
| Termo, manual em PDF, mapa | `content/site.json` → `termo`, `manual`, `mapa` |
| Mensalidade, PIX | `content/site.json` → `mensalidade`, `pixTipo`, `pixChave` |
| E-mails de contato | `content/site.json` → `emailDiretoria`, `emailMembros` |
| Diretoria | `content/site.json` → `diretoria` |
| Textos da página inicial | `content/home/<seção>.md` |
| Texto de segurança | `content/seguranca.md` |
| Ordem das seções, menu, rodapé, layout, cores | `src/` (código; peça a quem mantém o site ou a um agente) |
| Campos do Pages CMS | `.pages.yml` |

## Regras

- **Conteúdo fica em `content/`.** Não escreva textos da diretoria direto no código em `src/`.
- **`content/site.json` precisa ser JSON válido** (aspas duplas, vírgulas entre itens, sem vírgula sobrando no fim).
- **Frontmatter só tem `titulo`.** O Pages CMS apaga chaves que não estão declaradas no `.pages.yml`. Se uma chave nova for realmente necessária (em `site.json` ou no frontmatter), declare-a também no `.pages.yml`.
- **Um link de `site.json` nunca aparece repetido no Markdown.** O código já mostra esses links; repetir deixa links velhos para trás quando alguém atualiza só um lugar.
- **Níveis de título:** em `content/home/*.md` os subtítulos começam em `###` (o `##` é o título da seção, gerado pelo código); em `content/seguranca.md` começam em `##`. Não pule níveis.
- **Português do Brasil** em todo o texto do site e da documentação. Identificadores de código ficam como estão.
- **Acessibilidade:** texto alternativo (`alt`) em toda imagem, ordem correta dos títulos, bom contraste (use as variáveis de cor de `Base.astro`), links com texto que faça sentido fora de contexto.
- **Sem dependências novas** sem um motivo forte. CSS puro e JavaScript sem framework.
- **Nunca coloque dados pessoais de membros no repositório** (telefone, CPF, e-mail pessoal, listas de membros). O repositório é **público** e a LGPD se aplica. Na diretoria, só cargo e nome.
- **Os arquivos de `archive/wiki/` são só para consulta.** Não os publique nem os edite.
- O conteúdo da wiki é CC BY-SA 4.0. Ao reaproveitar trechos, mantenha a atribuição (veja `archive/README.md`).

## Créditos do Netlify (importante)

O plano gratuito do Netlify tem **300 créditos por mês**, e **cada deploy de produção custa 15** (cerca de 20 deploys por mês; o tráfego do site também consome créditos). **Se os créditos acabarem, o site sai do ar até o mês seguinte.**

- Cada commit no `main` gera um deploy de produção. **Cada "Salvar" no Pages CMS é um commit.**
- Junte várias mudanças em um único commit ou salvamento. Não faça vários commits pequenos seguidos.
- Deploys de branch e deploy previews são gratuitos. Use um branch para experimentar.
- Deploys que falham não consomem créditos.

## Antes de terminar qualquer mudança

Use o Node 24 (`.nvmrc`) e rode:

```sh
nvm use
npm test
npm run build
```

Os dois comandos precisam passar. O Netlify roda os mesmos (`npm test && npm run build`) e não publica se falharem.

## Tabela de horários

Os horários não ficam no repositório. `src/components/Schedule.astro` baixa a planilha do Google como CSV **no navegador do visitante** (`csvUrl()` em `src/lib/schedule.js` transforma o link de `planilhaHorarios` no link de exportação) e `parseSchedule()` monta a tabela. Mudanças na planilha aparecem no site na hora, sem deploy. A planilha precisa estar compartilhada como "qualquer pessoa com o link pode ver".

Formato que o leitor espera:

- uma linha de cabeçalho com os horários como colunas (ex.: `17:00`, `18h`);
- o dia da semana (`SEG`, `TER`, `QUA`, `QUI`, `SEX`) na coluna logo à esquerda do primeiro horário (coluna B), na primeira linha do bloco de cada dia;
- o nome do monitor na célula abaixo do horário de início, na linha do dia ou nas linhas seguintes do mesmo bloco.

Se o leitor não conseguir entender a planilha, o site mostra um link para a planilha em vez da tabela.

**Se o formato da planilha mudar:**

1. Baixe o CSV novo (Arquivo → Fazer download → CSV).
2. Atualize o `fixture` em `src/lib/schedule.test.js` com esse CSV e ajuste o resultado esperado.
3. Ajuste `parseSchedule()` em `src/lib/schedule.js` até `npm test` passar.
4. Rode `npm run build` e confira a seção de horários com `npm run dev`.

Não coloque nomes completos ou contatos de monitores no fixture além do que já é público na planilha.
