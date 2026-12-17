# Modelo de domínio e regras financeiras

## 1. Entidades principais

### Household
Unidade de compartilhamento familiar. Dados financeiros pertencem a um household.

### User
Identidade individual. Um usuário pode participar de um ou mais households se o produto vier a exigir.

### HouseholdMember
Vínculo entre usuário e household, com papel e estado de associação.

### Account
Conta financeira, carteira, conta bancária ou cartão, conforme o escopo evoluir. A modelagem inicial deve deixar claro o tipo da conta e sua moeda.

### Category
Classificação de receita ou despesa. Categorias podem ser específicas do household. Hierarquia de categorias pode ser adicionada quando necessária.

### FinancialTransaction
Movimentação financeira com tipo, valor, data, descrição, conta, categoria, autor e household.

### Budget
Limite planejado por período e categoria.

### RecurringTransaction
Regra para sugerir ou gerar movimentações recorrentes. Deve evitar duplicidade de execução.

### FinancialGoal
Objetivo financeiro, valor-alvo e progresso.

### TelegramUser
Vínculo entre uma identidade interna e o identificador de usuário/chat Telegram. O vínculo deve ser verificado antes de permitir operações.

## 2. Regras obrigatórias

1. Toda entidade financeira deve carregar ou derivar o `household_id`.
2. O backend deve verificar membership e permissão em toda leitura e escrita.
3. O cliente não define livremente o household efetivo da operação.
4. Valores são positivos e o tipo da transação determina o efeito financeiro; definir e documentar a convenção antes da implementação completa.
5. Usar `BigDecimal` no Java e `NUMERIC(19,2)` como ponto de partida, validando precisão e moeda.
6. Nunca usar `double` ou `float` para dinheiro.
7. Transferência é uma movimentação entre duas contas e não deve entrar como receita/despesa consolidada.
8. Transferência deve ser atômica: débito e crédito precisam ser persistidos juntos.
9. Não permitir editar ou excluir transação de outro household.
10. Registrar autor e timestamps. Operações sensíveis devem ser auditáveis.

## 3. Decisões de modelagem a fechar antes do módulo financeiro

- Suporte a múltiplas moedas ou apenas BRL na primeira versão.
- Cartão de crédito: compra, fechamento, vencimento, pagamento e estorno.
- Estorno e cancelamento versus exclusão física.
- Saldos iniciais e ajustes.
- Lançamentos parcelados.
- Como representar transferência: entidade própria ou duas pernas vinculadas.
- Política de precisão e arredondamento.

Não inventar essas regras durante a implementação. Propor alternativas e solicitar decisão.

## 4. Índices e integridade

- Índices para `household_id`, data da movimentação, conta e categoria.
- Chaves estrangeiras para relações obrigatórias.
- Constraints para valores e estados válidos.
- Unicidade contextual quando aplicável, por exemplo identificadores externos de atualização Telegram.
- Índices compostos devem refletir consultas reais.

## 5. Auditoria

Guardar, no mínimo, autor, data de criação e atualização. Para alterações financeiras relevantes, avaliar trilha de auditoria com valores anteriores e posteriores, sem registrar segredos.
