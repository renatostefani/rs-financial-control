# Documentação do projeto

Esta pasta é a referência funcional e técnica do Financial Control. Em caso de divergência entre uma implementação e uma decisão documentada, não altere silenciosamente a decisão: proponha uma atualização e registre a justificativa.

## Índice

| Documento | Conteúdo |
|---|---|
| `product/vision.md` | Objetivo, usuários, escopo e critérios de sucesso |
| `architecture/overview.md` | Arquitetura lógica e física |
| `architecture/decisions/ADR-001-modular-monolith.md` | Decisão pelo monólito modular |
| `architecture/decisions/ADR-002-postgresql.md` | Decisão pelo PostgreSQL |
| `architecture/decisions/ADR-003-web-authentication.md` | Estratégia inicial de autenticação Web |
| `domain/domain-model.md` | Entidades e regras financeiras |
| `api/api-guidelines.md` | Convenções REST e contrato inicial |
| `security/security.md` | Segurança e privacidade |
| `quality/testing.md` | Estratégia de testes |
| `operations/deployment.md` | Ambientes, Docker, deploy e backup |
| `development/roadmap.md` | Sequência recomendada de implementação |

## Ordem de leitura para um agente

1. `product/vision.md`
2. `architecture/overview.md`
3. `domain/domain-model.md`
4. Documento específico da tarefa
5. `security/security.md` e `quality/testing.md`, quando aplicável

## Gestão das decisões

Decisões que afetem tecnologia, segurança, modelo de dados, integração ou operação devem ser registradas como ADR (*Architecture Decision Record*) em `architecture/decisions/`.

Use o formato:
- Contexto
- Decisão
- Alternativas consideradas
- Consequências
- Estado (proposta, aceita ou substituída)
