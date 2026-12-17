# Skill — Desenvolvimento Backend Financeiro

## Objetivo
Procedimento reutilizável para implementar funcionalidades no backend Spring Boot com segurança e consistência financeira.

## Fluxo de trabalho

1. Identifique o módulo de domínio afetado.
2. Leia as regras correspondentes em `docs/domain/domain-model.md`.
3. Confirme o contrato da API em `docs/api/api-guidelines.md`.
4. Identifique autorização e household antes de escrever a consulta.
5. Defina DTOs de entrada e saída.
6. Implemente o caso de uso no serviço.
7. Implemente persistência e migração Flyway, se necessário.
8. Escreva testes positivos, negativos e de isolamento.
9. Atualize documentação e exemplos.
10. Execute testes e build.

## Regras para funcionalidades financeiras

- Representar dinheiro com `BigDecimal`.
- Definir escala e arredondamento explicitamente.
- Não usar `double`/`float`.
- Usar transação de banco em operações com múltiplos registros.
- Transferências devem debitar e creditar atomicamente.
- Evitar duplicidade em webhooks e tarefas recorrentes por meio de chave idempotente.
- Não apagar histórico financeiro silenciosamente.
- Não confiar em cálculos enviados pelo frontend.

## Segurança por household

Para cada operação:
- obter usuário autenticado;
- determinar household autorizado;
- validar papel/permissão;
- restringir query ao household;
- retornar erro sem vazar dados de terceiros.

## Integrações

- Encapsular provedores externos atrás de interfaces.
- Definir timeout, tratamento de falha e limites.
- Nunca colocar tokens no código.
- IA produz dados candidatos; serviços de domínio validam e decidem.
- Não permitir acesso direto da IA ao banco.

## Critério de conclusão
A funcionalidade deve possuir testes automatizados, documentação atualizada e nenhuma violação das regras globais.
