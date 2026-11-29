# Portal da LAES

- Trate `features/` como fonte editável e `runtime/` como base Nitro recuperada. Preserve o roteador compartilhado, autenticação, integrações e convenções visuais vigentes.
- Use Node 24. Trabalhe em branch própria, abra PR e aguarde o CI obrigatório. A Hostinger acompanha `main`. Use PR para toda mudança em produção e obtenha a aprovação do responsável antes do primeiro merge desta infraestrutura.
- Use `LAES_ENV=development` para depuração no LAES Dev e `LAES_ENV=test` para testes automatizados. Mantenha dados reais fora das fixtures, testes SQL e fluxos de autenticação simulados. Use somente chaves publishable no frontend. Mantenha segredos da Twitch no ambiente de execução da Hostinger.
- Consulte [laes-design-system](.agents/skills/laes-design-system/SKILL.md) para UI e [laes-qualidade-publicacao](.agents/skills/laes-qualidade-publicacao/SKILL.md) para build, QA, deploy e rollback.
- Preserve alterações locais existentes. Discuta mudanças de identidade, esquema, autenticação ou deploy que ultrapassem o escopo aprovado. Corrija falhas de teste antes de promover uma alteração.
