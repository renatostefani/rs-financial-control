# ADR-001 — Monólito modular

- Estado: Aceita
- Data: 2026-12-15

## Contexto
O sistema será utilizado pelo proprietário e sua família. A carga inicial e a equipe de desenvolvimento não justificam a complexidade de microsserviços.

## Decisão
Adotar um backend Spring Boot único, organizado por módulos de domínio. Web e Telegram reutilizam os mesmos serviços de aplicação.

## Alternativas consideradas
- Microsserviços: maior custo operacional, observabilidade e deploy distribuído.
- Backend único sem módulos: simples no início, mas aumenta acoplamento com o crescimento.

## Consequências
- Deploy e monitoramento mais simples.
- Transações financeiras locais mais diretas.
- Limites entre módulos devem ser respeitados para evitar acoplamento.
- Extração futura de serviços permanece possível se houver necessidade comprovada.
