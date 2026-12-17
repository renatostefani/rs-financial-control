# Instruções globais para agentes

## Missão

Desenvolver um sistema familiar de controle financeiro confiável, simples de operar e econômico de hospedar. O sistema terá uma aplicação Web e um bot Telegram, ambos apoiados pelo mesmo backend.

## Antes de alterar o projeto

1. Leia `docs/README.md`.
2. Leia os documentos relacionados à tarefa em `docs/`.
3. Leia o `AGENTS.md` e o `SKILL.md` da área afetada.
4. Inspecione o código existente antes de propor substituições.
5. Preserve decisões registradas em `docs/architecture/decisions/`.

## Regras obrigatórias

- Não invente requisitos. Quando uma regra financeira estiver ambígua, registre a dúvida e peça esclarecimento.
- Não introduza microsserviços, Redis, RabbitMQ, Keycloak ou Kubernetes sem aprovação explícita.
- Não duplique regras de negócio no frontend ou no bot.
- O backend é a autoridade para validação, autorização e cálculo financeiro.
- Toda entidade financeira deve estar associada a um `household`.
- Toda consulta ou mutação deve validar que o usuário autenticado pertence ao `household` alvo.
- Nunca confiar em `householdId`, `userId`, `role`, valor ou categoria enviados pelo cliente sem validação no servidor.
- Usar `BigDecimal` no Java e `NUMERIC` no PostgreSQL para dinheiro. Nunca usar `float`/`double` para valores monetários.
- Não representar transferência entre contas como receita ou despesa consolidada.
- Usar migrações Flyway; não depender de criação automática do schema em produção.
- Não registrar senhas, tokens, cookies, dados bancários completos ou segredos nos logs.
- Não adicionar segredos a arquivos versionados.
- Não fazer alterações destrutivas no banco sem migração explícita e plano de recuperação.
- Não afirmar que testes foram executados se não foram.

## Qualidade

- Escreva testes para regras de domínio e fluxos críticos.
- Prefira alterações pequenas e coesas.
- Atualize documentação e exemplos de API quando alterar contratos.
- Trate erros de forma previsível; não exponha stack traces ao cliente.
- Use nomes claros em inglês no código e documentação explicativa em português.
- Mantenha compatibilidade entre frontend e backend.
- Antes de concluir, informe arquivos alterados, decisões tomadas, testes executados e limitações.

## Definição de pronto

Uma tarefa está pronta quando:
1. atende ao requisito descrito;
2. respeita isolamento familiar e regras de segurança;
3. possui testes adequados;
4. não quebra o build;
5. atualiza a documentação pertinente;
6. descreve explicitamente qualquer pendência.
