<div align="center">

# CC Switch

### O Gerenciador Tudo-em-Um para Claude Code, Claude Desktop, Codex, Gemini CLI, Grok Build, OpenCode, OpenClaw, Hermes Agent, Pi, MiniMax Code, Kimi Code, DeepSeek Harness, Antigravity, Oh My Pi, GitHub Copilot CLI, WorkBuddy, WorkBuddy Code, ZCode, Qoder CLI e Step Code

**Alterne provedores de API com um clique e gerencie MCP, Skills e Prompts em um só lugar — chega de editar manualmente arquivos JSON / TOML / YAML.**

[![Versão](https://img.shields.io/github/v/release/farion1231/cc-switch?color=blue&label=version)](https://github.com/farion1231/cc-switch/releases)
[![Plataforma](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey.svg)](https://github.com/farion1231/cc-switch/releases)
[![Feito com Tauri](https://img.shields.io/badge/built%20with-Tauri%202-orange.svg)](https://tauri.app/)
[![Downloads](https://img.shields.io/github/downloads/farion1231/cc-switch/total)](https://github.com/farion1231/cc-switch/releases/latest)

<a href="https://trendshift.io/repositories/15372" target="_blank"><img src="https://trendshift.io/api/badge/repositories/15372" alt="farion1231%2Fcc-switch | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
<a href="https://www.star-history.com/#farion1231/cc-switch&Date"><picture><source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/badge?repo=farion1231/cc-switch&theme=dark" /><img alt="Star History Rank" src="https://api.star-history.com/badge?repo=farion1231/cc-switch" width="196" height="55" /></picture></a>

<a href="https://trendshift.io/repositories/15372?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-15372" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/15372/daily?language=Rust" alt="farion1231%2Fcc-switch | Trendshift" width="250" height="55"/></a>
<a href="https://trendshift.io/repositories/15372?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-15372" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/15372/weekly?language=Rust" alt="farion1231%2Fcc-switch | Trendshift" width="250" height="55"/></a>
<a href="https://trendshift.io/repositories/15372?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-15372" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/15372/monthly?language=Rust" alt="farion1231%2Fcc-switch | Trendshift" width="250" height="55"/></a>


[English](README.md) | [简体中文](README_ZH.md) | [繁體中文](README_ZH-TW.md) | [日本語](README_JA.md) | [한국어](README_KO.md) | [Türkçe](README_TR.md) | [Русский](README_RU.md) | [Deutsch](README_DE.md) | Português-BR | [Changelog](CHANGELOG.md)

**[Download](#download-e-instalação) · [Início Rápido](#início-rápido) · [Recursos](#recursos) · [Perguntas Frequentes](#perguntas-frequentes) · [Manual do Usuário](docs/user-manual/en/README.md)**

</div>



## MomoAI

Esta distribuição mantém o preset do gateway compatível MomoAI: [momoai.asia](https://momoai.asia/)

## Por que o CC Switch?

Ferramentas de codificação com IA como Claude Code, Codex e Gemini CLI têm cada uma seu próprio formato de configuração. Alternar provedores de API significa editar manualmente arquivos JSON, TOML, YAML ou `.env`, e MCP, Skills e prompts precisam ser mantidos separadamente em cada ferramenta.

O **CC Switch** reúne tudo isso em um único aplicativo desktop: escolha uma predefinição, insira sua chave e alterne com um clique. A alternância substitui apenas os dados de conexão — endpoint, chave e modelo —, então plugins, hooks, MCP e comentários que você adicionou continuam como estão.

- **Um Aplicativo, Vinte Ferramentas** — Claude Code, Claude Desktop, Codex, Gemini CLI, Grok Build, OpenCode, OpenClaw, Hermes, Pi, MiniMax Code, Kimi Code, DeepSeek Harness, Antigravity, Oh My Pi, GitHub Copilot CLI, WorkBuddy, WorkBuddy Code, ZCode, Qoder CLI e Step Code
- **Chega de Edição Manual** — Mais de 90 predefinições de provedores, incluindo AWS Bedrock, NVIDIA NIM e retransmissões da comunidade
- **Direto, Roteamento ou Agregação — Você Escolhe** — O modo Direto conecta a ferramenta diretamente ao provedor; o Roteamento encaminha as solicitações por sua máquina, convertendo formatos de API e fazendo failover automático, para que você use GPT no Claude Code e Claude no Codex; a Agregação coloca modelos de vários provedores em uma única lista de modelos no Claude Code, Claude Desktop, Codex ou Antigravity, e cada solicitação vai para o provedor do modelo escolhido
- **MCP, Skills e Prompts Centralizados** — Adicione servidores MCP e Skills uma vez e escolha para quais ferramentas sincronizá-los; os prompts são mantidos separadamente para cada ferramenta
- **Sessões Que Você Pode Ler** — Transforma os logs de sessão de cada ferramenta em uma visualização de leitura: o que cada turno fez, quais arquivos mudaram e qual etapa falhou, tudo em um relance
- **Uso e Cotas em um Relance** — Acompanhe o uso de tokens e os gastos mesmo sem roteamento local; a cota restante da assinatura e os saldos das contas aparecem diretamente nos cartões dos provedores e na bandeja do sistema
- **Multiplataforma** — Aplicativo desktop nativo para Windows, macOS e Linux, construído com Tauri 2

## Capturas de Tela

<table>
<tr>
<td align="center" width="50%"><img src="assets/release-notes/v4.0.0/main-en.png" alt="Interface principal: barra lateral, abas Direto / Roteamento / Agregação e cartões de provedores" width="400"><br>Interface Principal</td>
<td align="center" width="50%"><img src="assets/release-notes/v4.0.0/apps-en.png" alt="Página Aplicativos: versões, instalação e atualizações de todas as ferramentas de codificação com IA em um só lugar" width="400"><br>Página de Aplicativos</td>
</tr>
<tr>
<td align="center"><img src="assets/release-notes/v4.0.0/agg-en.png" alt="Modo de Agregação: um provedor padrão mais vários provedores adicionados" width="400"><br>Modo de Agregação</td>
<td align="center"><img src="assets/release-notes/v4.0.0/agg-codex-en.png" alt="Seletor de modelos do Codex listando modelos de vários provedores" width="400"><br>Lista de Modelos Agregados no Codex</td>
</tr>
<tr>
<td align="center"><img src="assets/release-notes/v4.0.0/session-en.png" alt="Visualização de leitura de sessão: resumos das etapas, detalhes de chamadas de ferramentas e estrutura da conversa" width="400"><br>Visualização de Leitura de Sessão</td>
<td align="center"><img src="assets/release-notes/v4.0.0/usage-en.png" alt="Uso: mapa de calor e registros de solicitações" width="400"><br>Uso</td>
</tr>
</table>

## Download e Instalação

### Requisitos do Sistema

- **Windows**: Windows 10 ou superior
- **macOS**: macOS 12 (Monterey) ou superior
- **Linux**: x86_64 ou ARM64 com glibc 2.35+ e WebKitGTK 4.1 — por exemplo, Ubuntu 22.04+, Debian 12+ e versões recentes do Fedora; RHEL / Rocky / Alma 8–9 ainda não são suportados

### Usuários do Windows

Baixe o instalador mais recente `CC-Switch-v{version}-Windows.msi` ou a versão portátil `CC-Switch-v{version}-Windows-Portable.zip` na página de [Releases](https://github.com/farion1231/cc-switch/releases). No Windows para ARM, baixe `CC-Switch-v{version}-Windows-arm64.msi` ou `CC-Switch-v{version}-Windows-arm64-Portable.zip`.

### Usuários do macOS

**Método 1: Instalar via Homebrew (Recomendado)**

```bash
brew install --cask cc-switch
```

Atualizar:

```bash
brew upgrade --cask cc-switch
```

**Método 2: Download manual**

Baixe `CC-Switch-v{version}-macOS.dmg` (recomendado) ou `.zip` na página de [Releases](https://github.com/farion1231/cc-switch/releases). É uma compilação Universal que roda nativamente em Macs com Apple Silicon e Intel.

> **Nota**: o CC Switch para macOS é assinado e notarizado pela Apple. Você pode instalá-lo e abri-lo diretamente.

### Usuários do Arch Linux

**Instalar via paru (Recomendado)**

```bash
paru -S cc-switch-bin
```

### Usuários do Linux

Baixe a versão mais recente para Linux na página de [Releases](https://github.com/farion1231/cc-switch/releases):

- `CC-Switch-v{version}-Linux-x86_64.deb` / `-Linux-arm64.deb` (Debian/Ubuntu)
- `CC-Switch-v{version}-Linux-x86_64.rpm` / `-Linux-arm64.rpm` (Fedora e outras distribuições RPM que trazem WebKitGTK 4.1)
- `CC-Switch-v{version}-Linux-x86_64.AppImage` / `-Linux-arm64.AppImage` (qualquer distribuição que atenda aos requisitos acima)

> **Flatpak**: não incluído nas versões oficiais. Você pode compilá-lo você mesmo a partir do `.deb` — veja [`flatpak/README.md`](flatpak/README.md) para instruções.

## Início Rápido

### Uso Básico

1. **Adicionar provedor**: selecione a ferramenta que deseja gerenciar na barra lateral e clique em "+" (Adicionar provedor) no canto superior direito da página → escolha uma predefinição ou crie uma configuração personalizada
2. **Alternar provedor**:
   - Interface principal: selecione o provedor → clique em "Ativar" (ferramentas em modo coexistência usam "Adicionar" / "Remover"; Pi e Oh My Pi usam "Ativar" / "Remover"; elas podem manter vários provedores ao mesmo tempo — a tabela abaixo mostra quais ferramentas são de coexistência)
   - Bandeja do sistema: uma linha por ferramenta (ferramentas em modo alternância mostram "nome · modo · provedor · cota"; ferramentas em modo coexistência mostram quantos provedores foram adicionados); clique no nome de um provedor em seu submenu para alternar para ele ou, em uma ferramenta em modo coexistência, para adicioná-lo (a remoção fica na janela principal)
3. **Entrar em vigor**: o Claude Code não precisa reiniciar; para Codex, Gemini CLI e Grok Build, reinicie o terminal ou a ferramenta de CLI; para o Antigravity, um `agy` recém-iniciado captura a mudança imediatamente, enquanto o aplicativo desktop precisa ser reiniciado; para o Claude Desktop, reinicie o aplicativo (veja as Perguntas Frequentes)
4. **Voltar ao login oficial**: alterne para o provedor oficial integrado na lista (por exemplo, "Claude Oficial"), reinicie a ferramenta e siga o fluxo de login/OAuth dela
5. **Roteamento e Agregação (opcional)**: as páginas de Claude Code, Claude Desktop, Codex, Gemini CLI, Grok Build e Antigravity têm abas "Direto" / "Roteamento" no topo, e Claude Code, Claude Desktop, Codex e Antigravity também têm "Agregação". Clicar em uma aba apenas muda o que você está vendo e não altera sua configuração; para alternar de fato, clique em "Iniciar roteamento" ou "Mudar para Agregação" na página, e clique em "Voltar para direto" para retornar. Use o Roteamento para usar provedores em formato OpenAI ou Gemini no Claude Code, ou Claude no Codex; use a Agregação para misturar modelos de vários provedores em uma única lista de modelos
6. **Gerenciar ferramentas**: a página "Aplicativos" na barra lateral mostra a versão, o local de instalação e a origem de cada ferramenta de codificação com IA em um só lugar; você pode instalar, atualizar ou atualizar todas, e escolher quais ferramentas aparecem na barra lateral

### MCP, Prompts, Skills, Projetos e Sessões

- **MCP**: clique em "MCP" na barra lateral → adicione servidores por modelos ou configuração personalizada (ou "Importar existentes") → ative/desative a sincronização para cada ferramenta
- **Prompts**: clique em "Prompts" na barra lateral → crie prompts com o editor Markdown → ative um para gravá-lo no arquivo de prompts dessa ferramenta
- **Skills**: clique em "Skills" na barra lateral → "Descobrir Skills" → pesquise no skills.sh ou navegue pelos repositórios do GitHub → instale com um clique nas ferramentas suportadas
- **Projetos**: primeiro ative "Mostrar seletor de projetos" em "Configurações → Geral" e, na página de Claude Code, Claude Desktop ou Codex, abra o seletor de projetos no topo → "Novo projeto" para salvar a configuração atual; depois, escolha-o no seletor para trocar toda a configuração de uma vez
- **Sessões**: clique em "Sessões" na barra lateral → navegue e pesquise o histórico de conversas, abra a visualização de leitura ou restaure as sessões de cada ferramenta
- **Contas**: clique em "Contas" na barra lateral para gerenciar logins de contas Claude, GitHub Copilot, ChatGPT, xAI (Grok), Kimi Code, DeepSeek Harness, Antigravity, WorkBuddy, WorkBuddy Code e Qoder, e usar suas assinaturas como provedores. O Kimi Code suporta várias contas oficiais, cada uma com credenciais separadas e um provedor nativo; o primeiro login usa o slot de credencial padrão nativo do Kimi. Gerencie login, reautenticação e logout aqui. Nós oficiais de OAuth do Kimi ainda presentes na configuração nativa são protegidos na página do provedor; perfis salvos podem ser excluídos depois que seus nós nativos forem removidos.

> **Nota**: na primeira execução, o CC Switch importa automaticamente suas configurações existentes de Claude Code, Codex, Gemini CLI, Grok Build e Antigravity como um provedor chamado `default` e adiciona um provedor oficial para cada uma dessas ferramentas e para o Claude Desktop, para que nada do que você configurou seja perdido.

Para guias detalhados sobre cada recurso, consulte o **[Manual do Usuário](docs/user-manual/en/README.md)**, cobrindo gerenciamento de provedores, MCP/Prompts/Skills, roteamento local e failover, e muito mais.

## Recursos

[Changelog Completo](CHANGELOG.md) | [Notas de Lançamento da v4.0](docs/release-notes/v4.0.4-en.md)

### Recursos Suportados por Ferramenta

| Ferramenta | Provedores | Roteamento Local | Agregação | Bandeja | MCP | Skills | Prompts | Sessões | Estatísticas de Uso |
| --- | --- | :---: | :---: | :---: | :---: | :---: | --- | :---: | :---: |
| Claude Code | Alternância | ✓ | ✓ | Alternância | ✓ | ✓ | CLAUDE.md | ✓ | ✓ |
| Claude Desktop | Alternância | ✓ | ✓ | Alternância | – | – | – | – | Somente roteamento |
| Codex | Alternância | ✓ | ✓ | Alternância | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| Gemini CLI | Alternância | ✓ | – | Alternância | ✓ | ✓ | GEMINI.md | ✓ | ✓ |
| Grok Build | Alternância | ✓ | – | Alternância | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| OpenCode | Coexistência | – | – | Adicionar | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| OpenClaw | Coexistência | – | – | Adicionar | – | – | Editor de espaço de trabalho | ✓ | – |
| Hermes | Coexistência | – | – | Adicionar | ✓ | ✓ | SOUL.md, Memória | ✓ | – |
| Pi | Coexistência | – | – | Adicionar | ✓ | ✓ | AGENTS.md, SYSTEM.md, modelos de prompt | ✓ | ✓ |
| MiniMax Code | Coexistência | – | – | Adicionar | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| Kimi Code | Coexistência | – | – | Adicionar | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| DeepSeek Harness | Coexistência | – | – | Adicionar | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| Antigravity | Alternância | ✓ | ✓ | Alternância | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| Oh My Pi | Coexistência | – | – | Adicionar | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| GitHub Copilot CLI | Coexistência / Abrir terminal | – | – | Adicionar | ✓ | ✓ | copilot-instructions.md | ✓ | ✓ |
| WorkBuddy | Coexistência | – | – | Adicionar | ✓ | ✓ | MEMORY.md | ✓ | ✓ |
| WorkBuddy Code | Coexistência | – | – | Adicionar | ✓ | ✓ | CODEBUDDY.md | ✓ | ✓ |
| ZCode | Coexistência | – | – | Adicionar | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| Qoder CLI | Coexistência | – | – | Adicionar | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| Step Code | Coexistência | – | – | Adicionar | ✓ | ✓ | AGENTS.md | ✓ | ✓ |

- **Alternância**: apenas um provedor fica ativo por vez; **Coexistência**: vários provedores são gravados na configuração da própria ferramenta ao mesmo tempo, e você escolhe um dentro da ferramenta. Os cartões de traga seu próprio modelo (BYOK) do GitHub Copilot CLI coexistem, enquanto seu cartão de login oficial apenas abre um terminal: o cartão não grava a configuração da ferramenta, e o terminal aberto por ele inicia a ferramenta com aquele cartão.
- **Roteamento Local**: o CC Switch encaminha solicitações na sua máquina e converte formatos de API; veja [Roteamento Local e Failover](#roteamento-local-e-failover) abaixo. O Claude Desktop também tem modos Direto e Roteamento e passa pelo mesmo roteamento local, mas sem failover; provedores de "Mapeamento de Modelos" (modelos não Claude) só funcionam no modo Roteamento.
- **Agregação**: coloca modelos de vários provedores em uma única lista de modelos e envia cada solicitação para o provedor do modelo escolhido; veja [Modo de Agregação](#modo-de-agregação) abaixo.
- **Bandeja**: ferramentas em modo alternância trocam de provedor pela bandeja; ferramentas em modo coexistência adicionam provedores pela bandeja, e a remoção fica na janela principal.
- **Sessões**: navegue e pesquise o histórico de conversas, abra a visualização de leitura e copie um comando de retomada para continuar uma conversa (retomar sessões de OpenClaw, Hermes, DeepSeek Harness, WorkBuddy e ZCode ainda não é suportado). O Hermes mostra apenas as 500 sessões mais recentes.
- **Estatísticas de Uso**: sem roteamento local, o uso é coletado dos logs de sessão locais de cada ferramenta; solicitações que passam pelo roteamento local também são contabilizadas.
- Os painéis de MCP, Skills, Prompts e Sessões abertos pela página do Claude Desktop se aplicam ao Claude Code.

### Gerenciamento de Provedores

- **Mais de 90 predefinições de provedores** — Escolha uma predefinição e insira sua chave para adicionar um provedor, ou crie uma configuração personalizada. O painel de adição permite pesquisar por nome (incluindo nomes em chinês) e domínio, e diferentes planos e regiões de um fornecedor são mesclados em uma linha
- **Somente campos-chave** — A alternância substitui apenas os dados de conexão, como endpoint, chave e modelo; plugins, hooks, MCP, configurações que você adicionou e comentários permanecem como estão. O editor mostra como o arquivo de configuração ficará após a alternância, e o CC Switch faz backup automático de cada arquivo de configuração antes de reescrevê-lo pela primeira vez
- **Projetos** — Salve o provedor atual, os servidores MCP, as Skills e os arquivos de prompt do Claude Code ou Codex como um projeto (para o Claude Desktop, apenas o provedor é salvo) e depois alterne toda a configuração com um clique no seletor de projetos no topo da página ou na bandeja; ao alternar para outro projeto, o estado atual é salvo automaticamente de volta no projeto anterior. O seletor de projetos fica oculto por padrão; ative "Mostrar seletor de projetos" em "Configurações → Geral"
- **Contas (Beta)** — Faça login em várias contas de Claude, GitHub Copilot, ChatGPT, xAI (Grok), Kimi Code, Antigravity, WorkBuddy, WorkBuddy Code e Qoder — além do login oficial do DeepSeek Harness (conta única) — em "Contas" na barra lateral e use essas assinaturas como provedores (cartões de assinatura de proxy reverso como Copilot, Codex OAuth e xAI OAuth no Claude Code / Claude Desktop / Codex exigem o modo Roteamento). Usar uma assinatura fora do cliente oficial pode violar os termos de serviço do fornecedor; avalie o risco por conta própria
- **Provedores de terceiros para Claude Desktop** — Conecte-se diretamente a endpoints compatíveis com Anthropic; para modelos não Claude, escolha "Mapeamento de Modelos" para mapear camadas como Sonnet, Opus e Haiku para os modelos reais do provedor por meio do roteamento local
- **Provedores universais** — Uma configuração sincroniza para Claude Code, Codex e Gemini CLI
- Alternância com um clique, alternância rápida pela bandeja do sistema (ferramentas em modo alternância trocam provedores, ferramentas em modo coexistência os adicionam), ordenação por arrastar e soltar, importação/exportação

### Roteamento Local e Failover

- **Conversão de formato de API** — O roteamento local converte solicitações entre Anthropic Messages, OpenAI Chat Completions, OpenAI Responses e Gemini Native: Claude Code e Claude Desktop podem usar provedores em formato OpenAI ou Gemini, e Codex e Grok Build podem usar provedores Chat Completions, Anthropic Messages ou Gemini Native
- **Ativação por ferramenta** — Claude Code, Claude Desktop, Codex, Gemini CLI, Grok Build e Antigravity podem entrar no modo Roteamento separadamente: clique em "Iniciar roteamento" na aba "Roteamento" no topo da página. No modo Roteamento, alternar provedores entra em vigor imediatamente para as solicitações seguintes (Codex, Gemini CLI e Grok Build ainda podem precisar de reinício se a alternância mudar o modelo, e Claude Desktop e o aplicativo desktop Antigravity precisam reiniciar para ver uma nova lista de modelos). Ao sair do CC Switch, ele grava de volta a configuração direta primeiro e se reconecta na próxima inicialização (exceto o Claude Desktop, que só lê sua configuração ao iniciar: sua configuração de roteamento permanece, então mantenha o CC Switch em execução enquanto o usa)
- **Failover automático** — Configure uma fila de failover para cada ferramenta (exceto Claude Desktop); quando uma solicitação falha, o CC Switch passa automaticamente para o próximo provedor da fila, com suporte de disjuntor e monitoramento de integridade dos provedores
- **Retificador** — Corrige automaticamente certas solicitações que alguns provedores upstream não conseguem tratar (por exemplo, assinaturas de Thinking ou fallback quando imagens não são suportadas)
- Provedores oficiais (por exemplo, Claude Oficial) não podem passar pelo roteamento local (exceto o OpenAI Oficial do Codex)
- O status do serviço de roteamento, o endereço de escuta e as configurações de failover ficam em "Configurações → Roteamento local"
- Guias: [Usando GPT no Claude Code](docs/guides/claude-codex-routing-guide-en.md) · [Usando Claude no Codex](docs/guides/codex-claude-routing-guide-en.md)

### Modo de Agregação

- **Uma lista de modelos, vários provedores** — Na página de Claude Code, Claude Desktop, Codex ou Antigravity, mude para "Agregação" e adicione alguns provedores; seus modelos aparecem todos no seletor de modelos do cliente. Cada solicitação vai para o provedor do modelo escolhido, sem precisar alternar no CC Switch
- **Adicionar e remover a qualquer momento** — Clique em "Adicionar" ou "Remover" no cartão do provedor e escolha um provedor como padrão; solicitações que não especificam um modelo agregado vão para ele. O OpenAI Oficial do Codex só pode ser o provedor padrão; assinaturas oficiais do Claude atualmente não são suportadas na Agregação; o Antigravity só aceita provedores que usam o mesmo protocolo que seu provedor padrão
- **Observações** — A Agregação não oferece failover; o Claude Code exige a versão 2.1.243 ou mais recente; Codex, Claude Desktop e Antigravity precisam reiniciar depois que a lista agregada muda, enquanto o Claude Code não. Ao trocar de modelo dentro de uma sessão, o novo modelo precisa reconstruir seu cache de prompt, então o primeiro turno custa um pouco mais
- Grande parte do design do modo Agregação é inspirada no [opencodex](https://github.com/lidge-jun/opencodex) — obrigado ao autor e aos contribuidores
- Documentação: [Manual do modo Agregação](docs/user-manual/en/4-proxy/4.6-aggregation.md) · [Guia ilustrado (chinês)](docs/guides/aggregation-mode-guide-zh.md)

### MCP, Prompts e Skills

- **Painel MCP unificado** — Gerencie todos os servidores MCP em um só lugar, escolha para quais ferramentas sincronizar cada um (todas as ferramentas exceto Claude Desktop e OpenClaw), importe configurações existentes de cada ferramenta e importe por Deep Link
- **Prompts** — Uma biblioteca de prompts por ferramenta com editor Markdown; ativar um prompt o grava no arquivo de prompts dessa ferramenta (CLAUDE.md / AGENTS.md / GEMINI.md), e o conteúdo existente do arquivo é salvo de volta na biblioteca primeiro, para que nada seja perdido. O Pi também pode editar SYSTEM.md, APPEND_SYSTEM.md e modelos de prompt
- **Skills** — Pesquise no skills.sh ou instale com um clique a partir de repositórios do GitHub ou arquivos ZIP; verifique atualizações e atualize todas com um clique; sincronize com cada ferramenta automaticamente, somente por links simbólicos ou somente por cópias; você pode opcionalmente armazená-las em `~/.agents/skills`
- Todos os três painéis suportam pesquisa, e MCP e Skills também podem ser ativados ou desativados todos de uma vez por ferramenta; provedores, servidores MCP e prompts são editados em página inteira na área de conteúdo, e você é avisado antes de sair com alterações não salvas

### Uso e Rastreamento de Custos

- **Painel de uso** — Funciona sem roteamento local: por padrão, ele verifica automaticamente os logs de sessão locais de cada ferramenta e acompanha solicitações, tokens, taxa de acerto de cache, velocidade de saída e gastos por provedor e modelo, com gráficos de tendência, um mapa de calor do ano inteiro e registros por solicitação
- **Cotas e saldos** — Os cartões dos provedores e a bandeja mostram o que resta e a contagem regressiva para reinício, por exemplo "5h 94% restante": cotas de assinaturas oficiais (Claude, ChatGPT, Gemini, SuperGrok), cotas de 5 horas / semanais / mensais do Coding Plan (Kimi, Zhipu GLM, MiniMax, Volcengine Ark etc.) e saldos de contas (DeepSeek, OpenRouter, SiliconFlow etc.); algumas precisam ser ativadas primeiro em "Configurar consulta de uso" no cartão do provedor, e para outros provedores você pode escrever um script de uso personalizado. Assinaturas ChatGPT também mostram os reinícios do limite restante e o saldo de Créditos do Codex
- **Preços personalizados** — Defina preços por modelo ou importe-os do models.dev ou modelinfo.dev

### Gerenciador de Sessões e Espaço de Trabalho

- **Visualização de leitura de sessão** — Analisa os logs de sessão de cada ferramenta em conteúdo estruturado: texto, raciocínio, chamadas de ferramentas, resultados de ferramentas e imagens são exibidos separadamente; cada turno de trabalho se recolhe em um resumo de uma linha (quantas etapas, quantos arquivos mudaram, quantas falhas), com etapas com falha marcadas em vermelho; uma estrutura da conversa fica à direita, com pesquisa dentro da sessão, exportação em Markdown e cópia de um único turno ou da conversa inteira
- **Lista e retomada** — Agrupe por projeto ou tempo, pesquise títulos, diretórios, mensagens ou IDs de sessão e exclua em massa; copie um comando de retomada para continuar uma conversa e, no macOS, retome em um terminal com um clique
- **Editor de espaço de trabalho** (OpenClaw) — Edite arquivos de agente (AGENTS.md, SOUL.md etc.) e memória diária
- **Memória** (Hermes) — Edite MEMORY.md e USER.md do Hermes

### Sistema e Plataforma

- **Sincronização em nuvem** — Sincronize entre dispositivos via WebDAV (Jianguoyun, Nextcloud, Synology NAS etc.) ou armazenamento compatível com S3 (AWS S3, Cloudflare R2, Alibaba Cloud OSS, Tencent Cloud COS etc.); você também pode colocar o diretório de configuração do CC Switch em uma pasta de nuvem como Dropbox, OneDrive ou iCloud
- **Gerenciamento de ferramentas de CLI** — Na página "Aplicativos" da barra lateral, veja as versões atual e mais recente de ferramentas de linha de comando como Claude Code e Codex, instale, atualize ou atualize todas com um clique e diagnostique instalações duplicadas; no Windows, também pode gerenciar ferramentas dentro do WSL (veja as Perguntas Frequentes)
- **Deep Link** (`ccswitch://`) — Importe provedores, servidores MCP e prompts, ou adicione repositórios de skills, com um clique por um link; crie links com o [gerador online](https://github.com/xianyu110/cc-switch/blob/main/deplink.html); proprietários de sites que desejam um botão de importação podem seguir o [guia de integração](https://github.com/farion1231/cc-switch/blob/main/docs/guides/deeplink-site-integration-guide-en.md)
- **Utilitários integrados** — Pule a confirmação de primeira execução do Claude Code, oculte a atribuição de IA, faça a extensão Claude Code do VS Code seguir as alternâncias de provedor do CC Switch e muito mais
- Tema Escuro / Claro / Sistema, inicialização automática, atualização automática, gravações atômicas, backups automáticos (veja onde cada backup fica e quanto espaço ocupa em "Configurações → Dados"), i18n (chinês simplificado, chinês tradicional, inglês, japonês, coreano, turco, russo, alemão, português do Brasil)

## Perguntas Frequentes

<details>
<summary><strong>Quais ferramentas de IA o CC Switch suporta?</strong></summary>

O CC Switch suporta vinte ferramentas: **Claude Code**, **Claude Desktop**, **Codex**, **Gemini CLI**, **Grok Build**, **OpenCode**, **OpenClaw**, **Hermes**, **Pi**, **MiniMax Code**, **Kimi Code**, **DeepSeek Harness**, **Antigravity**, **Oh My Pi**, **GitHub Copilot CLI**, **WorkBuddy**, **WorkBuddy Code**, **ZCode**, **Qoder CLI**, **Step Code**. Cada ferramenta tem predefinições de provedores e gerenciamento de configuração dedicados; veja [Recursos Suportados por Ferramenta](#recursos-suportados-por-ferramenta) para o que cada uma suporta.

</details>

<details>
<summary><strong>Preciso reiniciar o terminal depois de alternar provedores?</strong></summary>

Depende da ferramenta:

- **Claude Code**: suporta a troca a quente dos dados do provedor — não precisa reiniciar.
- **Codex, Gemini CLI, Grok Build**: reinicie o terminal ou a ferramenta de CLI para que as alterações entrem em vigor (o CC Switch avisa após a alternância). No modo Roteamento, as solicitações vão imediatamente para o novo provedor, mas as três ferramentas ainda podem precisar de reinício se a alternância mudar o modelo.
- **Antigravity**: um `agy` recém-iniciado captura a mudança na hora; o aplicativo desktop Antigravity só lê sua configuração ao iniciar, então reinicie-o.
- **Modo Agregação**: mudanças nos modelos agregados do Claude Code entram em vigor imediatamente; para o Codex, entrar ou sair da Agregação e alterar a lista de modelos agregados exigem um reinício completo — veja a próxima pergunta. Claude Desktop e Antigravity também precisam reiniciar para ver a nova lista de modelos.
- **Claude Desktop**: saia completamente e reabra o Claude Desktop; no modo Roteamento, mantenha também o CC Switch em execução.
- **Ferramentas em modo coexistência** (OpenCode, OpenClaw, Hermes, Pi e as outras ferramentas marcadas como "Coexistência" em [Recursos Suportados por Ferramenta](#recursos-suportados-por-ferramenta)): clicar em "Adicionar" ("Ativar" para Pi e Oh My Pi) grava o provedor na configuração da própria ferramenta junto com os outros; depois você escolhe o modelo que deseja dentro da ferramenta. O Kimi Code também oferece um botão "Alternar" para selecionar o modelo de um provedor; modelos ainda referenciados como primário ou secundário não podem ser removidos. Veja o [guia de integração do Kimi Code](docs/kimi-code-integration-zh.md) (em chinês) para detalhes de configuração e conta.

</details>

<details>
<summary><strong>No modo Agregação, por que os modelos agregados não aparecem em /model do Codex?</strong></summary>

O Codex lê sua lista de modelos apenas na inicialização. Depois de entrar ou sair do modo Agregação, adicionar ou remover um provedor agregado ou alterar os modelos agregados de um provedor, reinicie completamente o Codex para ver a nova lista:

- **Codex CLI**: fechar o terminal e executar `codex` novamente não é suficiente. Todo `codex` em cada terminal compartilha um único daemon em segundo plano, e ele precisa ser reiniciado para capturar a nova lista. Quando o CC Switch detecta que o Codex ainda está usando a lista antiga, ele mostra um aviso no topo da página do Codex; clique em "Reiniciar daemon do Codex" no aviso. Reiniciar interrompe quaisquer tarefas em execução no daemon.
- **Aplicativo desktop Codex**: saia completamente e reabra-o (pressione ⌘Q no macOS; fechar a janela não é suficiente).
- **Extensões de editor**: reabra a janela do editor.

O Claude Code não é afetado: mudanças nos modelos agregados entram em vigor imediatamente.

</details>

<details>
<summary><strong>Alternar provedores mudará meus plugins, hooks ou outras configurações?</strong></summary>

Não. Ao alternar provedores para Claude Code, Codex, Gemini CLI, Grok Build ou Antigravity, o CC Switch substitui apenas os **campos-chave** no arquivo de configuração: o endpoint, a chave, o nome do modelo e o protocolo de API (além do esforço de raciocínio para Codex e do método de autenticação para Gemini CLI), junto com algumas opções de compatibilidade que pertencem ao provedor (como a janela de contexto do Claude Code). Plugins, hooks, permissões, MCP, variáveis de ambiente que você adicionou, comentários e formatação permanecem como estão e se aplicam a todos os provedores.

Você pode alterar essas configurações compartilhadas na própria ferramenta ou editando o arquivo de configuração manualmente. Você também pode editar qualquer provedor no CC Switch: o editor mostra "como o arquivo de configuração ficará após alternar para este provedor". Ao salvar, os campos-chave são armazenados nesse provedor, e todas as outras alterações são gravadas no arquivo de configuração e se aplicam a todos os provedores.

Portanto, o antigo "Trecho de Configuração Comum" não é mais necessário, e seus botões foram removidos. Configurações que estavam no seu trecho antes da atualização já foram gravadas no arquivo de configuração quando você alternou, então permanecem. Antes de o CC Switch reescrever cada arquivo de configuração pela primeira vez, ele também faz backup do original em `~/.cc-switch/backups/live-first-write/`.

</details>

<details>
<summary><strong>Alterei o modelo dentro da ferramenta — por que ele volta depois que eu alterno e retorno?</strong></summary>

O modelo é um campo-chave e pertence ao provedor. Um modelo que você escolhe dentro da ferramenta (como com `/model` no Claude Code) permanece em vigor até a próxima alternância; ao alternar, o modelo no arquivo de configuração é substituído pelo salvo no provedor de destino, e o CC Switch não salva o modelo que você escolheu de volta no provedor anterior. Para continuar usando um modelo a longo prazo, edite esse provedor no CC Switch.

Versões mais antigas salvavam todo o arquivo de configuração de volta no provedor quando você alternava. Isso não acontece mais: congelava plugins e outras configurações compartilhadas em um provedor, fazendo com que fossem perdidos ao alternar para outro.

</details>

<details>
<summary><strong>Por que não consigo excluir o provedor em uso no momento?</strong></summary>

O CC Switch segue o princípio de design de "intrusão mínima" — mesmo que você desinstale o aplicativo, suas ferramentas continuarão funcionando normalmente.

Portanto, para ferramentas que usam um provedor ativo por vez (Claude Code, Claude Desktop, Codex, Gemini CLI, Grok Build, Antigravity), o sistema sempre mantém uma configuração em uso, pois excluir todas as configurações tornaria a ferramenta correspondente inutilizável; para excluí-la, primeiro alterne para outro provedor. Da mesma forma, o provedor padrão no modo Agregação não pode ser removido; primeiro torne outro provedor o padrão. Ferramentas em modo coexistência (como OpenCode, OpenClaw, Hermes, Pi, MiniMax Code e outras) não estão sujeitas a essa restrição — você pode excluir qualquer provedor diretamente. Se você raramente usa uma ferramenta, pode ocultá-la da barra lateral na página "Aplicativos". Para voltar ao login oficial, veja a próxima pergunta.

</details>

<details>
<summary><strong>Como volto ao login oficial?</strong></summary>

No CC Switch, as listas de provedores de Claude Code, Claude Desktop, Codex, Gemini CLI e Grok Build incluem cada uma um provedor oficial integrado (**Claude Oficial**, **Claude Desktop Oficial**, **OpenAI Oficial**, **Google Oficial**, **Grok Oficial**); se você o excluiu, adicione-o de volta pelas predefinições. Depois de alternar para o provedor oficial, siga o fluxo de login da própria ferramenta (por exemplo, `/login` no Claude Code, `codex login` no Codex), e então você poderá alternar livremente entre o provedor oficial e provedores de terceiros.

Para o Codex, você também pode fazer login em várias contas ChatGPT dentro do CC Switch via "Entrar com ChatGPT" e escolher uma "Conta a usar" para cada cartão **OpenAI Oficial**, para que alternar entre várias contas Plus, Pro ou Team leve um clique; cartões definidos como "Seguir login do Codex" continuam usando o login da própria CLI do Codex.

Observação: assinaturas oficiais usam o login da própria ferramenta e não passam pelo roteamento local. Provedores oficiais não podem ser selecionados no modo Roteamento (os cartões OpenAI Oficial do Codex são a exceção); volte primeiro para Direto.

</details>

<details>
<summary><strong>Depois que inicio o roteamento, por que meu arquivo de configuração aponta para 127.0.0.1?</strong></summary>

No modo Roteamento, as solicitações da ferramenta vão primeiro para o roteamento local do CC Switch (`http://127.0.0.1:15721` por padrão), e o CC Switch as encaminha para o provedor selecionado. É por isso que o arquivo de configuração da ferramenta contém apenas o endereço local e a chave de espaço reservado `PROXY_MANAGED`; para o Claude Code, o nome do modelo também é gravado como um alias fixo, como `claude-sonnet-5` (o menu `/model` ainda mostra o nome real do modelo). O endereço real do provedor, a chave e o modelo ficam todos armazenados no CC Switch. O modo Agregação funciona da mesma forma.

Nos registros de solicitações em "Uso" na barra lateral, você pode ver "modelo solicitado → modelo real" para cada solicitação.

No modo Roteamento, alternar muda o provedor que o roteamento usa; o provedor que você estava usando antes de entrar no Roteamento permanece o mesmo e é rotulado como "Direto" em seu cartão. Ao clicar em "Voltar para direto", o arquivo de configuração é gravado de volta com a configuração desse provedor direto. Sair do CC Switch também grava de volta o provedor direto primeiro, e ele se reconecta na próxima inicialização do CC Switch. O Claude Desktop é a exceção: ele só lê sua configuração ao iniciar, então o CC Switch deixa sua configuração de roteamento no lugar ao sair.

</details>

<details>
<summary><strong>Posso usar APIs compatíveis com OpenAI, Gemini ou modelos locais no Claude Code?</strong></summary>

Sim, mas você precisa usar o Roteamento. Ao editar o provedor, defina "Formato upstream" em "Opções avançadas" para corresponder à API do provedor: escolha "OpenAI Chat Completions" para serviços que oferecem apenas um endpoint Chat Completions (como muitos servidores de modelos locais), "OpenAI Responses API" para serviços que oferecem um endpoint Responses e "Gemini Native generateContent" para Gemini. Depois clique em "Iniciar roteamento" na aba "Roteamento" da página do Claude Code. Escolher o formato errado ou não iniciar o roteamento geralmente resulta em um erro 404 ou 405.

Por outro lado, escolher "Chat Completions", "Anthropic Messages" ou "Gemini Native" como "Formato upstream" no Codex ou Grok Build permite usar provedores nesses formatos; isso também exige Roteamento. Veja [Usando GPT no Claude Code](docs/guides/claude-codex-routing-guide-en.md) e [Usando Claude no Codex](docs/guides/codex-claude-routing-guide-en.md) para detalhes.

</details>

<details>
<summary><strong>A "Verificação de conectividade" passou, então por que as solicitações ainda falham?</strong></summary>

A "Verificação de conectividade" no cartão do provedor apenas verifica se o endereço do provedor está acessível; ela não envia uma solicitação real de modelo, então não consegue verificar se a chave de API e o nome do modelo estão corretos. Quando as solicitações falharem, verifique a chave, o nome do modelo e o formato upstream; para solicitações que passam pelo Roteamento, você também pode ver o erro exato nos registros de solicitações em "Uso" na barra lateral.

</details>

<details>
<summary><strong>Onde meus dados ficam armazenados?</strong></summary>

Por padrão, tudo fica armazenado na pasta `.cc-switch` no seu diretório pessoal (`C:\Users\<user>\.cc-switch` no Windows):

- **Banco de dados**: `cc-switch.db` (SQLite — provedores, MCP, prompts, Skills, projetos, registros de uso etc.)
- **Configurações locais**: `settings.json` (configurações no nível do dispositivo, como o diretório de configuração de cada ferramenta, a política de backup e os detalhes de conexão da sincronização em nuvem)
- **Backups**: `backups/` (backup automático a cada 24 horas por padrão, mantendo os 10 mais recentes; ajustável em "Configurações → Dados → Backup e Restauração"; "Outros backups" abaixo lista o local e o tamanho de todos os outros backups, que você pode limpar por categoria)
- **Skills**: `skills/` (pode ser alterado para `~/.agents/skills` nas Configurações), sincronizadas com cada ferramenta por links simbólicos por padrão, com fallback para cópia se falhar
- **Backups de Skills**: `skill-backups/` (criados automaticamente antes de desinstalar ou atualizar uma habilidade, mantendo os 20 mais recentes)
- **Credenciais OAuth e de contas**: `copilot_auth.json`, `codex_oauth_auth.json`, `xai_oauth_auth.json`, `claude_accounts.json`, `agy_accounts.json`, `kimi_accounts.json`, `qoder_accounts.json`, `codebuddy_accounts.json`, `workbuddy_accounts.json` e `claude-accounts/`
- **Índice de pesquisa de sessões**: `session-index.db` (índice local de pesquisa em texto completo do Gerenciador de Sessões)
- **Logs**: `logs/cc-switch.log` e `crash.log` — anexe-os ao relatar um problema
- **Estado do dispositivo**: `live-state.json` (se cada ferramenta está atualmente em modo Direto, Roteamento ou Agregação e o que foi gravado por último), `codex-login-stash.json` (o login oficial do Codex movido de lado quando você alterna para um provedor de terceiros, restaurado quando você volta para um oficial)
- **Arquivos de configuração originais**: `backups/live-first-write/` (o arquivo de configuração de cada ferramenta como estava antes de o CC Switch reescrevê-lo pela primeira vez)

Depois de alterar "Diretório de configuração do CC Switch" em "Configurações → Dados → Localização", todos os arquivos acima, exceto `settings.json`, o estado do dispositivo e os arquivos de configuração originais, são armazenados no novo diretório. O CC Switch não move arquivos existentes automaticamente, então copie-os manualmente primeiro. `settings.json`, o estado do dispositivo e os arquivos de configuração originais pertencem apenas a este computador: eles sempre ficam no diretório padrão e não são incluídos na sincronização em nuvem.

</details>

<details>
<summary><strong>Como gerencio ferramentas dentro do WSL no Windows?</strong></summary>

O CC Switch não detecta o WSL automaticamente. Em "Configurações → Configuração do aplicativo", altere o diretório de configuração da ferramenta correspondente para um caminho dentro do WSL, por exemplo `\\wsl.localhost\Ubuntu\home\<user>\.claude`; depois de salvar, o CC Switch lê e grava a configuração dentro do WSL (o diretório de configuração de cada ferramenta pode ser alterado aqui). Depois que isso é definido, a página "Aplicativos" na barra lateral também detecta e atualiza essa ferramenta na distribuição WSL correspondente.

Observação: o Roteamento e a Agregação escrevem `127.0.0.1` como endereço na configuração. No modo de rede NAT padrão do WSL2, `127.0.0.1` dentro do WSL não consegue alcançar o roteamento local no Windows; mude o WSL para o modo de rede espelhada.

</details>

<details>
<summary><strong>Existe uma versão de linha de comando ou sem interface gráfica?</strong></summary>

O CC Switch em si só é distribuído como um aplicativo desktop que requer uma interface gráfica (veja [Download e Instalação](#download-e-instalação) para requisitos do sistema). Para servidores, sessões SSH ou máquinas sem ambiente desktop, recomendamos o **[CC Switch CLI](https://github.com/SaladDay/cc-switch-cli)**, mantido pela comunidade: oferece uma interface de terminal interativa (TUI) e um modo de linha de comando, suporta Claude Code, Codex, Gemini CLI, OpenCode, OpenClaw, Hermes e Pi, e pode ser instalado via Homebrew (`brew install cc-switch-cli`) ou um script de instalação.

Por padrão, o CC Switch CLI compartilha o diretório de dados `~/.cc-switch` com o aplicativo desktop e é compatível com a sincronização WebDAV do aplicativo desktop. Os dois projetos são lançados separadamente, e a versão do banco de dados que a CLI suporta às vezes fica atrás do aplicativo desktop; se você vir uma mensagem de "versão do banco de dados muito recente", atualize a CLI ou aguarde ela alcançar.

</details>

<details>
<summary><strong>Linux (Wayland + NVIDIA): cliques não são registrados e a janela fica preta ao redimensionar</strong></summary>

O AppImage força `GDK_BACKEND=x11` (XWayland) para evitar uma falha histórica no Wayland nativo. Em configurações mais recentes de Wayland + NVIDIA, isso pode deixar a área de conteúdo web sem cliques (os botões da barra de título ainda funcionam) e deixar a janela preta ao redimensionar. Inicie com a opção de escape para voltar ao Wayland nativo:

```bash
CC_SWITCH_GDK_BACKEND=wayland ./CC-Switch-*.AppImage
```

Se você iniciar a partir de um ícone da área de trabalho, adicione-o à linha `Exec=` do arquivo `.desktop` (ex.: `env CC_SWITCH_GDK_BACKEND=wayland /caminho/para/AppImage`) ou defina-o no ambiente da sessão. A variável é genérica: em compositores Wayland com tiling (sway/Hyprland) onde os cliques não são registrados, tente `CC_SWITCH_GDK_BACKEND=x11`. Deixá-la sem definir mantém o comportamento padrão.

</details>

<details>
<summary><strong>Linux: mudar o WebView para renderização por software</strong></summary>

No WebKitGTK 2.54.4 ou mais recente com dispositivos de renderização GPU acessíveis, o CC Switch ativa a aceleração do WebView e usa memória compartilhada para transferir quadros. Se você vir uma janela em branco, artefatos de desenho ou travamentos ao redimensionar, saia do CC Switch e reinicie com `CC_SWITCH_DISABLE_GPU=1`.

```bash
CC_SWITCH_DISABLE_GPU=1 ./CC-Switch-*.AppImage
```

</details>

Para mais perguntas, consulte as [Perguntas Frequentes](docs/user-manual/en/5-faq/5.2-questions.md) no Manual do Usuário.

## Contribuindo

Issues e sugestões são bem-vindas! Antes de desenvolver um novo recurso, abra uma issue para discutir a abordagem primeiro; PRs de recursos que não se encaixam bem no projeto podem ser fechados.

Para configuração de desenvolvimento, verificações pré-envio e notas de arquitetura, veja [CONTRIBUTING.md](CONTRIBUTING.md); para dúvidas de uso, consulte primeiro [SUPPORT.md](SUPPORT.md); relate vulnerabilidades de segurança em particular conforme descrito em [SECURITY.md](SECURITY.md).

**Tech stack**: Tauri 2 · Rust · React 18 · TypeScript · SQLite

## Histórico de Estrelas

[![Gráfico do Histórico de Estrelas](https://api.star-history.com/svg?repos=farion1231/cc-switch&type=Date)](https://www.star-history.com/#farion1231/cc-switch&Date)

## Licença

MIT © Jason Young
