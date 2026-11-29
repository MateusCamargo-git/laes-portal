# LAES — Portal da Liga Alfenense de E-Sports

Código da aplicação publicada em https://ligaalfenense.com.br. O GitHub é a origem de publicação; a Hostinger executa o build deste repositório. Não publique os antigos ZIPs nem a antiga aplicação Vite sobre este portal.

## Desenvolvimento e publicação

Use Node.js 24. Alterações seguem por branch de trabalho, PR, CI obrigatório,
merge aprovado e deploy automático na Hostinger. O CI inicia o servidor de teste
automaticamente. Para depuração com LAES Dev, use `.env.example` e os comandos
do [procedimento de publicação](docs/publicacao.md).

O build fixa a mesma configuração Supabase no cliente, SSR, CSP e APIs do
artefato. O ambiente de teste usa fixtures isoladas e os ambientes reais
aceitam somente chaves Supabase publishable.

A saída é `.output/`, o tipo de aplicação na Hostinger é **Nitro** e a entrada é `server/index.mjs` dentro dessa saída. O build não altera os arquivos de entrada e recalcula os tamanhos/ETags dos assets. Todos os módulos de navegador recebem uma versão única para manter imports circulares, roteador e React na mesma instância.

## Onde alterar

- `features/navigation/`: cabeçalho compartilhado e menu responsivo.
- `features/about/`: equipes atuais na apresentação da liga.
- `features/teams/`: equipes, cadastro de atleta, painel, convites e elencos.
- `features/profiles/`: comunidade e perfis públicos.
- `features/badges/`: insígnias e administração.
- `features/tournaments/`: cards e agenda por modalidade.
- `features/live/`: diretório e transmissões da Twitch.
- `features/loading/`: estados de carregamento.
- `runtime/public/images/`: logos e imagens locais, incluindo as seis equipes padronizadas.
- `runtime/server/`: servidor Nitro, segurança, serviço Twitch e rotas legadas.
- `runtime/public/assets/`: base preservada das rotas legadas e adapters compartilhados de React/backend.
- `scripts/build.mjs`: compilação das funcionalidades editáveis, versionamento do grafo e registro de assets.
- `test/`: regressões de segurança, datas, Twitch e integridade da publicação.

Parte da aplicação original só estava disponível como JavaScript compilado na hospedagem. Essa parte foi recuperada e está versionada em `runtime/`; os arquivos React originais dessas rotas não foram inventados. As funcionalidades com fontes recuperadas permanecem editáveis em `features/` e são recompiladas no build.

## Dados e segredos

Os dados atuais permanecem no Supabase. Execute SQL de teste apenas em LAES Dev ou em ambiente descartável, com dados sintéticos. Mantenha arquivos `.env`, senhas e chaves privilegiadas fora do Git. As credenciais Twitch existentes ficam nas variáveis de ambiente da Hostinger. A chave pública do Supabase presente no cliente é protegida pelas regras do banco.

## Reversão

Use o [procedimento de rollback](docs/publicacao.md#rollback) para restaurar o deploy saudável e sincronizar o Git por PR de reversão.

Detalhes da manutenção: [docs/maintenance-20261117.md](docs/maintenance-20261117.md).
