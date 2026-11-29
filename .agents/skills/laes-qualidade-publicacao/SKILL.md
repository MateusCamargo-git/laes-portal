---
name: laes-qualidade-publicacao
description: Orienta build, testes isolados, revisão, publicação e rollback do Portal da LAES.
---

# Qualidade e publicação da LAES

Consulte o [procedimento operacional](../../../docs/publicacao.md) para comandos e ordem de publicação. Confirme o ambiente e o SHA antes de acionar qualquer operação remota. A produção é publicada pela integração Git da Hostinger após o merge aprovado.

Use `break-ui` para testar estados extremos com dados sintéticos, `web-design-guidelines` para revisão de código de interface e `web-quality-audit` para auditoria da página renderizada. Use `find-skills` se houver uma lacuna concreta. Para operações de hospedagem ou banco, consulte as skills da Hostinger ou do Supabase conforme o alvo.
