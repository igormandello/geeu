# GEEU — Grupo de Escalada Esportiva da Unicamp

## Sobre o projeto

Site do GEEU, grupo voluntário de escalada da FEF/Unicamp. Substitui a wiki antiga (geeu.org). É um site estático feito com [Astro](https://astro.build) e publicado no Netlify. Os horários de monitoria vêm ao vivo de uma planilha do Google.

Detalhes técnicos, regras e "onde mudar o quê": [AGENTS.md](AGENTS.md).

## Como editar

Todo o conteúdo editável está em `content/`. Há três jeitos de editar:

1. **Pages CMS (recomendado):** entre pelo link do convite recebido por e-mail e edite em formulários. Não precisa de conta no GitHub. Cada "Salvar" publica o site (veja os créditos do Netlify abaixo).
2. **Editor web do GitHub:** abra o arquivo em `content/` no GitHub, clique no lápis, edite e faça o commit. Precisa de conta no GitHub com acesso ao repositório.
3. **Agente de IA** (Claude Code, Cursor, Codex…): peça a mudança. O agente segue o [AGENTS.md](AGENTS.md).

Os **horários de monitoria** se editam direto na planilha do Google, não aqui.

## Desenvolvimento local

```sh
nvm use          # Node 24 (.nvmrc)
npm install
npm run dev      # servidor local em http://localhost:4321
npm test         # testes do leitor da planilha
npm run build    # gera o site em dist/
```

## Deploy

No Netlify, importe o repositório do GitHub. As configurações de build vêm do `netlify.toml` (`npm test && npm run build`, pasta `dist`) e a versão do Node vem do `.nvmrc`. Cada commit no `main` publica o site.

O plano gratuito tem 300 créditos por mês e cada deploy de produção custa 15 (cerca de 20 por mês). **Se os créditos acabarem, o site sai do ar até o mês seguinte.** Junte as mudanças em poucos commits ou salvamentos. Deploys de branch e previews são gratuitos.

## Configurar o Pages CMS

Feito uma vez por quem mantém o repositório (precisa de acesso de escrita no GitHub):

1. Entre em [app.pagescms.org](https://app.pagescms.org) com o GitHub.
2. Instale o GitHub App do Pages CMS na conta dona do repositório e abra o repositório.
3. O `.pages.yml` já está pronto. Confira se as entradas aparecem certas e faça uma edição de teste.
4. Em **Collaborators**, use **Invite collaborator** para convidar a diretoria por e-mail. Cada pessoa precisa entrar com o mesmo e-mail que recebeu o convite.

Documentação: [início rápido](https://pagescms.org/docs/quick-start/) e [convidar colaboradores](https://pagescms.org/docs/guides/collaborators/).

## Passagem de diretoria

Checklist anual:

- [ ] Atualizar `diretoria` em `content/site.json` (só cargo e nome).
- [ ] Convidar a nova diretoria no Pages CMS e remover quem saiu.
- [ ] Se quem mantém o site sair: transferir o repositório do GitHub e o site do Netlify para alguém da nova diretoria (ou para uma conta do grupo).
- [ ] Conferir se a planilha de horários continua compartilhada como "qualquer pessoa com o link pode ver".
- [ ] Todo semestre: atualizar `formulario` com o link do novo formulário (o mesmo para visitantes e membros) e deixá-lo vazio quando ele fechar, ao fim do semestre.

## Migração da wiki

O texto-fonte de todas as páginas da wiki está em [`archive/wiki/`](archive/README.md) (não é publicado).

**Migrado:**

| Página da wiki | No site |
| --- | --- |
| Página principal | seções da página inicial |
| Manual para novos membros | `/seguranca` + link para o PDF no Drive |
| Tabela de horários | ao vivo da planilha do Google |
| Termo de responsabilidade | link para o Drive |
| Lista de tarefas | "Como ajudar" (sem as tarefas de administração da wiki) |
| Lista de emails | "Diretoria e contato" |
| GEEU | resumo curto em "Sobre" |

**Não migrado** (continua em `archive/wiki/`):

- Histórico detalhado da página "GEEU": eventos, Campeonatos Caipira, Aberturas de Temporada, Rankings Regionais, Produções Científicas.
- "Onde escalar": informações da Pedreira do Jardim Garcia.
- "Galeria de arte": só o logo e o favicon foram reaproveitados; os 44 arquivos enviados à wiki não foram arquivados.
- Tarefas de administração da wiki, de "Lista de tarefas".
- A página "Escalada" nunca existiu.

**Pendente (manual):**

- O domínio `geeu.org` ainda aponta para a wiki (DNS na Cloudflare). Depois, apontar para o Netlify e redirecionar `/wiki/*` para a página inicial. Os administradores da wiki estão listados em [`archive/README.md`](archive/README.md).
- O PDF impresso do manual cita "https://geeu.org".

## Licença do conteúdo da wiki

O conteúdo vindo da wiki é CC BY-SA 4.0: Conteúdo da wiki do Grupo de Escalada Esportiva da Unicamp (geeu.org), colaboradores da wiki. Licença: <https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br>.
