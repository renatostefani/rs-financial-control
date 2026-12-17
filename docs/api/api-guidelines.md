# Diretrizes da API REST

## 1. Convenções

- Prefixo: `/api`
- JSON em UTF-8.
- Nomes de propriedades em `camelCase`.
- Datas e horários em ISO 8601; definir timezone de negócio (normalmente `America/Sao_Paulo`).
- Valores monetários serializados como string decimal ou número JSON com contrato explícito; preferir string decimal para evitar imprecisão em clientes JavaScript.
- DTOs de request/response; nunca expor entidades JPA.
- Erros consistentes, preferencialmente `application/problem+json` (RFC 9457).
- Paginação para coleções potencialmente grandes.
- Validar entrada no servidor.

## 2. Endpoints iniciais planejados

| Método | Caminho | Objetivo |
|---|---|---|
| GET | `/api/health` | Health simplificado |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Identidade atual |
| GET | `/api/dashboard` | Resumo |
| GET | `/api/accounts` | Listar contas |
| POST | `/api/accounts` | Criar conta |
| GET | `/api/categories` | Listar categorias |
| POST | `/api/categories` | Criar categoria |
| GET | `/api/transactions` | Listar movimentações |
| POST | `/api/transactions` | Criar movimentação |
| GET | `/api/transactions/{id}` | Consultar movimentação |
| PUT | `/api/transactions/{id}` | Atualizar movimentação |
| DELETE | `/api/transactions/{id}` | Cancelar/excluir conforme regra aprovada |
| GET | `/api/reports/monthly` | Resumo mensal |
| POST | `/api/telegram/webhook` | Receber atualização Telegram |

A tabela é um plano, não afirma que todos os endpoints já estejam implementados.

## 3. Exemplo de criação de despesa

Request ilustrativo:

```json
{
  "type": "EXPENSE",
  "amount": "85.00",
  "currency": "BRL",
  "description": "Supermercado",
  "occurredAt": "2026-12-15T10:30:00-03:00",
  "accountId": "uuid-da-conta",
  "categoryId": "uuid-da-categoria"
}
```

O `householdId` e o `createdBy` devem ser derivados do contexto autenticado no servidor, não aceitos como autoridade a partir do payload.

## 4. Segurança

- Rotas privadas exigem autenticação.
- Autorização é aplicada no serviço/camada de domínio, não apenas escondendo controles no frontend.
- Respostas não devem revelar existência de dados de outro household.
- Proteger operações mutáveis contra CSRF quando usar cookie de sessão.
- Webhook Telegram deve validar um segredo de webhook e deduplicar updates.
