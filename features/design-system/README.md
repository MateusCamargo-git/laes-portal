# Design system da LAES

A LAES deve ajudar alguém de Alfenas e região a sair do jogo casual, encontrar uma equipe e entender o que precisa para competir. A linguagem visual combina composição de imprensa esportiva, fotografia em escala e interfaces de operação com dados de leitura rápida.

## Identidade e superfícies

Preserve Chakra Petch, o logotipo, os escudos, o leão e o mascote oficiais. Use o símbolo para identidade e o mascote quando houver função editorial. Mostre pessoas ou lugares reais quando houver material autorizado. Identifique imagens ilustrativas. Use dados públicos reais e exponha estados vazios quando faltarem dados.

| Token | Valor | Papel |
| --- | --- | --- |
| `--laes-red` | #A21F25 | Ação principal e sinalização de marca |
| `--laes-red-deep` | #8D1E1D | Links em fundos claros e ação pressionada |
| `--laes-orange` | #E08821 | Foco em fundo escuro, data, seleção e sinal competitivo |
| `--laes-black` / `--laes-white` | #000000 / #FFFFFF | Contraste editorial e estrutura |
| `--laes-paper` | #ECEADB | Índice, agrupamento e superfície quente |
| `--laes-canvas` | #F8F7F1 | Plano de leitura |
| `--laes-oxblood` | #350D15 | Campanha, menus e enquadramento esportivo |
| `--laes-ink-soft` / `--laes-rule` | #555044 / #CDC8B6 | Texto secundário e divisórias |

Use texto, forma e semântica junto com cor nos estados de disputa, vaga, seleção e erro. Reserve o vermelho da marca para ações e destaque. Laranja sobre off-white precisa de validação de contraste.

## Tipografia, grid e ritmo

- Chakra Petch local para títulos, navegação, datas e posições. Use pesos 400 e 700 licenciados junto dos arquivos da fonte. Texto de leitura e formulário usam a fonte do sistema.
- A escala parte de 13 a 16 px para metadados e controles, 16 a 19 px para texto e `--laes-title` para títulos de seção. O título de campanha é fluido e limitado pelo espaço da coluna.
- O frame divide a largura disponível e tem limite de 1328 px, com margens fluidas. As composições de campanha e território usam largura total com alinhamento ao frame. A navegação móvel coloca ações de conta e destinos em grupos.
- O ritmo usa 4, 8, 12, 16, 24, 32, 48 e 64 px. Use linhas e colunas para relações. Reserve contêineres para conteúdo que tem fronteira própria.

## Padrões de componentes

- `laes-action` representa o próximo passo dominante. A variante clara é para superfícies escuras. `laes-text-link` sinaliza destinos secundários.
- `SectionHeading` alinha título e acesso à visão completa. `DirectionIcon` usa 18 px, traço 1,7, `currentColor` e fica oculto de tecnologia assistiva quando acompanhado de texto.
- `QueryMessage` distingue carregando, erro com nova tentativa e ausência de dados. Mantenha o espaço de carregamento compatível com o conteúdo final. Use `role="status"` para mudança assíncrona e `role="alert"` quando um erro exigir atenção.
- Campos têm rótulo persistente, estado de foco e erro associado. Nas áreas operacionais, alinhe campos por assunto, separe navegação de ação e mantenha controles de salvar ou cancelar previsíveis.
- Uma agenda é uma lista de decisões com data, modalidade e destino. Um elenco é um índice de participantes. Uma história territorial recebe fotografia e texto em leitura editorial. Evite transformar esses três formatos em grades idênticas.
- Mantenha links como links e controles de abertura como botões de disclosure, com `aria-expanded`, Escape e devolução de foco. Navegações preservam acesso aos mesmos destinos, permissões e autenticação.

## Movimento e acessibilidade

`--laes-fast` define 160 ms para feedback de controle, `--laes-arrival` define 320 ms para a entrada da campanha e `--laes-ease` define desaceleração curta. Hover depende de ponteiro quando apropriado. Use opacidade e deslocamentos de poucos pixels. Honre `prefers-reduced-motion`, mantenha foco visível e confirme toque, teclado, navegação em telas de 320 px e legibilidade com nomes longos.

## Referências de direção

FACEIT e VALORANT Esports informaram os caminhos de entrada e a leitura da agenda. Riot Games e PlayStation orientaram a identidade de cada modalidade. Team Liquid, Nike e Strava informaram o protagonismo da pessoa e do lugar. Linear, Vercel e Discord orientaram hierarquia de produto, estados e descoberta em navegação. A composição da LAES foi construída com seus próprios ativos e dados.

[FACEIT](https://www.faceit.com/en) · [VALORANT Esports](https://valorantesports.com/en-US) · [Riot Games](https://www.riotgames.com/en) · [PlayStation](https://www.playstation.com/en-us/) · [Team Liquid](https://teamliquid.com/) · [Nike](https://www.nike.com/) · [Strava](https://www.strava.com/) · [Linear](https://linear.app/) · [Vercel](https://vercel.com/) · [Discord](https://discord.com/)
