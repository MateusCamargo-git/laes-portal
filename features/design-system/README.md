# Design system da LAES

Os tokens em `tokens.css` definem os papéis da paleta oficial para a homepage e o cabeçalho compartilhado. O build entrega a Chakra Petch localmente; os arquivos da fonte e a licença estão em `runtime/public/fonts/`.

| Papel | Uso |
| --- | --- |
| Vermelho e vinho | Ação principal, links e ênfase editorial. |
| Laranja | Foco e orientação em superfícies escuras. |
| Preto, branco e off-white | Texto, superfícies de marca e leitura. |

`laes-frame` alinha cabeçalho e conteúdo. `laes-action` define o botão principal. Links secundários permanecem sublinhados no conteúdo. Os títulos usam Chakra Petch e os parágrafos longos usam a fonte de sistema.

As interações usam feedback de foco, cor e deslocamento curto nos controles. A preferência de movimento reduzido desativa o deslocamento animado. O cabeçalho móvel mostra conta e destinos em duas colunas, enquanto o cabeçalho de desktop mantém os destinos competitivos visíveis e agrupa o conteúdo editorial.

A homepage usa os componentes e consultas já publicados para modalidades, agenda, equipes, campanhas, comunidade, Twitch e notícias. Outras áreas podem adotar os tokens gradualmente.
