# Visão do produto

## 1. Objetivo

Construir um sistema de controle financeiro para uso do proprietário e de sua família. O produto permitirá registrar e consultar movimentações por uma aplicação Web e por conversas no Telegram.

## 2. Público e acesso

- Uso privado pelo núcleo familiar.
- Cada pessoa terá sua própria identidade de acesso.
- Os membros poderão compartilhar uma área financeira familiar (`household`).
- O modelo deve permitir mais de uma família/household no futuro, sem exigir infraestrutura multi-tenant complexa.
- A autorização deve ser aplicada no servidor em todas as operações.

## 3. Canais

### Aplicação Web
Interface principal para:
- dashboard;
- contas;
- receitas, despesas e transferências;
- categorias;
- orçamentos;
- metas;
- relatórios;
- administração de membros.

### Telegram
Canal conversacional para:
- registrar movimentações;
- consultar informações;
- receber notificações;
- futuramente interpretar linguagem natural com IA.

O Telegram não terá regras financeiras próprias. Deve invocar os mesmos serviços de aplicação usados pela API Web.

## 4. Escopo funcional por etapas

### Primeira versão
- autenticação;
- criação e associação de membros a um household;
- cadastro de contas;
- cadastro de categorias;
- receitas e despesas;
- transferências entre contas;
- consulta e filtros de movimentações;
- dashboard básico.

### Etapas posteriores
- integração Telegram;
- recorrências;
- orçamentos;
- metas;
- relatórios avançados;
- IA para interpretação de mensagens;
- notificações.

## 5. Fora do escopo inicial

- integração bancária automática/Open Finance;
- conciliação automática de extratos;
- emissão fiscal;
- contabilidade empresarial;
- microsserviços;
- aplicativo móvel nativo;
- Kubernetes;
- infraestrutura de mensageria dedicada.

## 6. Princípios de produto

- Dados financeiros devem ser consistentes e auditáveis.
- A interface deve tornar explícito o que será registrado.
- Operações interpretadas por IA devem exigir confirmação quando houver ambiguidade ou risco de erro.
- O sistema deve permitir correção rastreável de lançamentos.
- Privacidade e isolamento dos dados são requisitos centrais.

## 7. Critérios de sucesso

- Um membro consegue registrar e consultar movimentações sem assistência técnica.
- Web e Telegram apresentam os mesmos dados.
- Transferências não distorcem receitas e despesas.
- Nenhum usuário acessa dados de outro household sem associação e permissão.
- Backups podem ser restaurados e verificados.
