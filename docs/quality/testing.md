# Estratégia de qualidade e testes

## Backend
- Testes unitários para regras de domínio e serviços.
- Testes de integração para repositórios e transações com PostgreSQL (preferencialmente Testcontainers).
- Testes de API para autenticação, autorização e validação.
- Testes negativos para acesso cruzado entre households.
- Testes para transferências atômicas e consistência de saldos.

## Frontend
- Testes unitários para utilitários e regras de apresentação.
- Testes de componentes para formulários e estados de erro/loading.
- Testes de integração para fluxos principais.
- Testes E2E para login, criação de lançamento e consulta no dashboard quando a aplicação amadurecer.

## Critérios mínimos
- Toda regra financeira nova deve ter teste.
- Toda rota privada deve ter teste de autorização.
- Toda migração deve ser validada em banco limpo e em atualização.
- Não depender de serviços externos reais em testes automatizados.
- Build e testes devem rodar no CI.

## Revisão antes de concluir
- `./mvnw test`
- `npm run lint` (quando configurado)
- `npm run build`
- `docker compose config`
