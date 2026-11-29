# Desenvolvimento e publicação do Portal da LAES

1. Crie uma branch de trabalho e abra um PR para `main`. Para alterações críticas, valide primeiro em `develop` e no projeto Supabase LAES Dev, com contas e dados sintéticos.
2. Aguarde o check **Build e testes isolados** e a aprovação de merge. A Hostinger observa `main`, usa Node 24 e executa `npm run build` para gerar `.output`, com entrada `server/index.mjs`. O workflow de validação do pacote e os artefatos do GitHub servem para conferência.
3. Confirme no hPanel que o deploy concluiu para o SHA do merge. Valide o domínio oficial em desktop e mobile, incluindo home, navegação, campeonatos, equipes, login e proteção de rotas privadas. Use sessão anônima e checagens de leitura para a validação rotineira.

## Ambientes

| Alvo | Configuração |
| --- | --- |
| Teste | `LAES_ENV=test`, host reservado `.invalid` e chave fictícia. O runner inicia o Nitro automaticamente, simula fetch no SSR e aplica mocks e bloqueio de rede externa no Chromium. |
| Desenvolvimento | `LAES_ENV=development`, projeto LAES Dev e sua chave publishable. O build valida o projeto. |
| Produção | `LAES_ENV=production` ou modo padrão de `npm run build`, compatível com o comando já configurado na Hostinger. O build usa a chave pública já usada pelo portal, com substituição opcional de uma chave publishable quando houver rotação. |

Para depurar localmente com Node 24, copie `.env.example` para `.env`, preencha a chave publishable do LAES Dev e execute `npm ci`, `node --env-file=.env scripts/build.mjs` e `npm start`. O bundle fixa o destino Supabase para cliente, SSR, CSP e diretório Twitch. Mantenha as credenciais da Twitch na Hostinger. Em caso de rotação da chave pública de produção, atualize a origem do build e o monitor de saúde no mesmo plano de mudança.

Para reproduzir o CI, configure `LAES_ENV=test` no shell e execute `npm ci`, `npm run build`, `npm test`, `npx playwright install chromium` e `npm run test:browser`. Os testes SQL são executados apenas em desenvolvimento ou bancos descartáveis, com fixtures sintéticas. Confira o projeto de destino antes de executar e use transações quando previsto.

## Rollback

Antes do merge, confira no hPanel se a versão saudável atual está identificada e se há espaço para retenção de versões. Se a publicação falhar, abra **Deployments → Roll back**, selecione o ID da versão saudável e valide o domínio novamente. Abra um PR de reversão para sincronizar `main`. Se o painel estiver sem versão restaurável, o PR de reversão gera um novo deploy. Preserve as variáveis existentes da Twitch durante a operação.

Rollback de aplicação mantém os dados do Supabase. Alterações de esquema exigem um plano próprio de compatibilidade e recuperação. Preserve o histórico Git, sem reescrever `main`.

[Documentação de rollback da Hostinger](https://www.hostinger.com/support/how-to-redeploy-a-node-js-application/)

## LAES Stats e Brawl Stars

Gere uma chave em https://developer.brawlstars.com/ autorizando o IPv4 público de saída da aplicação. Defina `BRAWL_STARS_API_TOKEN` nas variáveis de ambiente da aplicação Node.js na Hostinger. Guarde o token apenas no servidor.

No painel, em Configurações, selecione Brawl Stars e salve a Player Tag (começando com #) no campo **Player Tag ou nick**. Em Meu perfil, abra LAES Stats e selecione **Consultar dados do Brawl Stars**. Valide com uma tag válida. O endpoint usa o token do servidor e limita consultas ao provedor.
