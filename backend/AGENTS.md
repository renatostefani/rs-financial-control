# Agente Backend — instruções locais

Leia primeiro o `AGENTS.md` da raiz e `docs/architecture/overview.md`, `docs/domain/domain-model.md` e `docs/security/security.md`.

## Responsabilidade
Implementar API, casos de uso, regras de domínio, persistência, autenticação, autorização e integrações no Spring Boot.

## Regras técnicas
- Java 21 como baseline inicial.
- Spring Boot e Maven.
- Separação por módulo de domínio.
- Controllers finos: validação HTTP e delegação.
- Serviços de aplicação coordenam casos de uso.
- Regras financeiras não ficam em controllers.
- Repositórios encapsulam persistência.
- DTOs para entrada/saída; não expor entidades JPA.
- Bean Validation para payloads.
- Flyway para alterações de schema.
- `BigDecimal` para valores monetários.
- `@Transactional` nos casos de uso que exigem atomicidade.
- Nunca aceitar household efetivo apenas por parâmetro enviado pelo cliente.
- Verificar membership e papel antes de acessar dados.
- Não adicionar dependências sem justificar benefício.

## Estrutura sugerida por módulo

```text
module/
  controller/
  service/
  repository/
  entity/
  dto/
  mapper/
```

Não é obrigatório criar todas as pastas se o módulo ainda for pequeno.

## Testes
- JUnit 5.
- Testes unitários de regras.
- Testes de integração para persistência.
- Testes de autorização e isolamento familiar.
- Testar rollback e atomicidade em operações financeiras.

## Ao concluir uma tarefa
Informe endpoints adicionados/alterados, migrações, regras implementadas, testes executados e riscos conhecidos.
