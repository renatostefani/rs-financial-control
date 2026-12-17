# Roadmap de desenvolvimento

## Fase 0 — Fundação
- [x] Estrutura inicial do repositório.
- [x] Documentação e instruções para agentes.
- [x] Backend com health endpoint.
- [x] Frontend com verificação de API.
- [x] Docker Compose inicial.
- [ ] Pipeline CI completo.

## Fase 1 — Identidade e família
- Cadastro/login/logout.
- Household e associação de membros.
- Papéis e autorização.
- Testes de isolamento.

## Fase 2 — Núcleo financeiro
- Contas.
- Categorias.
- Receitas e despesas.
- Transferências.
- Histórico e filtros.

## Fase 3 — Dashboard
- Saldos.
- Resumo mensal.
- Gráficos e filtros.

## Fase 4 — Telegram
- Registro e validação de webhook.
- Vinculação segura.
- Consulta e registro de movimentações.
- Idempotência e deduplicação.

## Fase 5 — Planejamento
- Recorrências.
- Orçamentos.
- Metas.
- Relatórios.

## Fase 6 — IA
- Interface abstrata para provedor.
- Extração estruturada de intenção.
- Validação determinística no backend.
- Confirmação antes de ações ambíguas.
- Avaliação e testes de segurança de prompt injection.

## Fase 7 — Produção
- TLS e domínio.
- CI/CD.
- Backups externos.
- Monitoramento e alertas.
- Teste de restauração e rollback.
