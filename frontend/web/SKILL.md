# Skill — Desenvolvimento Frontend Financeiro

## Objetivo
Procedimento para construir telas React + TypeScript consistentes, acessíveis e integradas à API.

## Fluxo de trabalho

1. Identifique a feature (`transactions`, `accounts`, `dashboard` etc.).
2. Leia o contrato do endpoint em `docs/api/api-guidelines.md`.
3. Defina tipos TypeScript para request/response.
4. Implemente ou reutilize a função em `services/`.
5. Construa componentes pequenos e focados.
6. Trate loading, erro, vazio e sucesso.
7. Implemente acessibilidade e responsividade.
8. Adicione testes.
9. Execute lint/build e atualize documentação se o contrato mudou.

## Padrões de interface

- Layout consistente e responsivo.
- Formulários com labels, mensagens de validação e confirmação para ações destrutivas.
- Tabelas com paginação/filtros quando necessário.
- Feedback claro após salvar ou falhar.
- Evitar modais para fluxos longos.
- Não esconder erros de API.
- Datas e moeda formatadas em utilitários.
- Não inventar dados financeiros de demonstração em telas de produção.

## Dados monetários

- Tratar valores vindos da API como strings decimais quando esse for o contrato.
- Não somar valores financeiros usando ponto flutuante JavaScript.
- Preferir exibir totais calculados pelo backend.
- Para gráficos, documentar qualquer conversão numérica e suas limitações; nunca usar o valor convertido como fonte contábil.

## Sessão e segurança

- Não guardar credenciais ou tokens em `localStorage`.
- Enviar cookies de sessão conforme configuração do cliente HTTP.
- Implementar o mecanismo CSRF acordado com o backend.
- Não confiar em controles visuais para autorização.
- Não expor segredos de integração no bundle frontend.

## Critério de conclusão
A tela deve consumir contrato real/documentado, ser acessível, tratar estados e compilar sem erros TypeScript.
