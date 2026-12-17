# Financial Control — Starter

Sistema familiar de controle financeiro com interface Web (React + TypeScript), bot Telegram e backend Java/Spring Boot.

## Estado deste repositório

Este é um esqueleto inicial executável, não um produto pronto para produção. Ele inclui:
- documentação funcional e técnica;
- instruções para agentes de IA;
- backend Spring Boot com endpoint de health;
- frontend React + TypeScript com Vite;
- PostgreSQL em Docker Compose;
- Nginx para servir o frontend e encaminhar `/api`;
- configuração inicial de desenvolvimento local.

## Pré-requisitos

- Git
- Docker Desktop com Docker Compose
- Java 21+
- Node.js LTS e npm (para executar o frontend fora do Docker)

## Executar com Docker

Na raiz do repositório:

```bash
docker compose -f infrastructure/docker-compose.yml up --build
```

Acesse:
- Web: http://localhost:8080
- Health da API: http://localhost:8080/api/health
- PostgreSQL: localhost:5432 (somente para desenvolvimento local)

Para encerrar:

```bash
docker compose -f infrastructure/docker-compose.yml down
```

Para apagar também os dados locais do banco (ação destrutiva):

```bash
docker compose -f infrastructure/docker-compose.yml down -v
```

## Executar sem Docker (desenvolvimento)

Backend:

```bash
cd backend
./mvnw spring-boot:run
```

No Windows PowerShell:

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

Frontend:

```bash
cd frontend/web
npm install
npm run dev
```

O Vite encaminha `/api` para `http://localhost:8081`. O backend deve estar em execução na porta 8081.

## Configuração

As configurações locais ficam em `infrastructure/.env`. Crie esse arquivo a partir de `.env.example`:

```bash
cp infrastructure/.env.example infrastructure/.env
```

Nunca coloque senhas reais, tokens Telegram ou chaves de IA no Git.

## Documentação

Comece por `docs/README.md`. Leia também o `AGENTS.md` da raiz e o `AGENTS.md`/`SKILL.md` da área em que estiver trabalhando.

## Princípios do projeto

- Monólito modular; não criar microsserviços sem decisão arquitetural explícita.
- PostgreSQL como fonte oficial dos dados.
- Valores monetários em `BigDecimal` no Java e `NUMERIC` no banco.
- Web e Telegram compartilham serviços de domínio e regras de negócio.
- Toda operação deve respeitar o isolamento por família (`household`).
- Segurança, auditoria e backups são requisitos de produto.
- Não adicionar Redis, RabbitMQ, Keycloak ou Kubernetes na primeira versão.
