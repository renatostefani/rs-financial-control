# Visão da arquitetura

## 1. Estilo arquitetural

Monólito modular com frontend independente. Um único backend Spring Boot expõe API REST, aplica regras de domínio e integra os canais externos.

Não dividir em microsserviços sem evidência concreta de necessidade operacional ou de escala.

## 2. Componentes

- **React + TypeScript + Vite:** aplicação Web estática.
- **Nginx:** serve os arquivos Web, termina TLS e encaminha `/api` ao backend.
- **Spring Boot:** API REST, autenticação, autorização, casos de uso, regras financeiras e integrações.
- **PostgreSQL:** persistência relacional.
- **Telegram Bot API:** integração conversacional via webhook.
- **Provedor de IA:** integração opcional e encapsulada por uma interface de aplicação.
- **Docker Compose:** execução local e implantação inicial em VPS.
- **GitHub Actions:** validação, build e pipeline de publicação.

## 3. Diagrama lógico

```mermaid
flowchart TD
    W[React Web] -->|HTTPS /api| N[Nginx]
    T[Telegram] -->|Webhook HTTPS| N
    N --> B[Spring Boot]
    B --> D[(PostgreSQL)]
    B --> AI[Provedor de IA]
    B --> TG[Telegram Bot API]
```

## 4. Fluxo de requisição

1. O cliente envia uma requisição HTTPS.
2. Nginx encaminha `/api/*` ao Spring Boot.
3. Spring Security autentica e estabelece o contexto do usuário.
4. A camada de aplicação identifica o household permitido.
5. O domínio valida a operação.
6. O repositório persiste a alteração em transação.
7. A API retorna DTO, sem expor entidades JPA diretamente.

## 5. Organização backend

Organizar por domínio funcional:
- `identity`
- `household`
- `account`
- `category`
- `transaction`
- `planning`
- `reporting`
- `integration`
- `notification`
- `shared`

Cada módulo pode conter `controller`, `service`, `repository`, `entity`, `dto` e `mapper`. Não criar abstrações genéricas antes de haver necessidade real.

## 6. Organização frontend

Organizar por funcionalidade:
- `features/dashboard`
- `features/transactions`
- `features/accounts`
- `features/categories`
- `features/budgets`
- `features/reports`
- `features/goals`
- `features/family`

Componentes genéricos ficam em `components/`; comunicação HTTP fica em `services/`.

## 7. Comunicação e hospedagem

Em produção, preferir mesmo domínio:
- `/` → frontend estático;
- `/api/` → backend;
- webhook Telegram → endpoint dedicado no backend.

O PostgreSQL não deve ser exposto publicamente. Apenas Nginx deve aceitar tráfego público. A porta do backend também deve permanecer na rede interna em produção.

## 8. Configuração

- Configuração por variáveis de ambiente.
- Segredos fora do repositório.
- Arquivos `.env` locais ignorados pelo Git.
- Separar configuração de desenvolvimento, teste e produção.
- Não incluir credenciais reais em exemplos.

## 9. Decisões ainda abertas

- VPS/provedor e domínio definitivos.
- Provedor de IA.
- Política final de papéis e permissões familiares.
- Estratégia de retenção e destino externo dos backups.
- Política de confirmação para diferentes tipos de ação do bot.
