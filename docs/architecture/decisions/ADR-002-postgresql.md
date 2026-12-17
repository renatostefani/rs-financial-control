# ADR-002 — PostgreSQL como banco principal

- Estado: Aceita
- Data: 2026-12-15

## Contexto
O sistema precisa de integridade relacional, transações, consultas e consistência para dados financeiros e familiares.

## Decisão
Utilizar PostgreSQL como banco relacional principal e Flyway para versionamento do schema.

## Alternativas consideradas
- SQLite: excelente para aplicações embarcadas ou muito simples, mas menos adequado ao cenário de servidor multiusuário concorrente.
- MariaDB: alternativa válida, mas não oferece vantagem suficiente para justificar a troca.

## Consequências
- Banco robusto para transações e integridade.
- Necessidade de backup e manutenção operacional.
- Valores monetários serão armazenados em `NUMERIC`.
