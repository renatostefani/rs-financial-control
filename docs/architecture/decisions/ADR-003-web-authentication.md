# ADR-003 — Sessão HTTP para autenticação Web

- Estado: Aceita para a primeira versão
- Data: 2026-12-15

## Contexto
A aplicação Web será servida no mesmo domínio da API. Não há requisito inicial para clientes móveis nativos ou terceiros consumindo a API.

## Decisão
Usar Spring Security com sessão HTTP e cookie seguro. Configurar `HttpOnly`, `Secure` em produção, `SameSite` adequado e proteção CSRF.

## Alternativas consideradas
- JWT com refresh token: adiciona gestão de tokens, revogação e armazenamento no cliente sem benefício claro nesta fase.
- Keycloak: robusto, mas adiciona um serviço e operação desnecessários no início.

## Consequências
- Fluxo de autenticação mais simples para navegador.
- CSRF deve ser configurado corretamente.
- Autenticação do webhook Telegram será independente da sessão Web.
- Reavaliar se surgirem clientes externos ou requisitos de SSO.
