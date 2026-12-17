# Operação e implantação

## Desenvolvimento local
Docker Compose executa Nginx, backend e PostgreSQL. O frontend pode ser executado pelo Vite para hot reload.

## Produção inicial
VPS Linux com Docker Engine e Docker Compose. Dimensionamento inicial sugerido: 2 vCPU e 4 GB RAM, sujeito a medição real de consumo e custo.

## Serviços
- Nginx: único serviço exposto à Internet.
- Backend: rede interna.
- PostgreSQL: rede interna, volume persistente.
- Frontend: arquivos estáticos servidos pelo Nginx.

## Variáveis
Usar `infrastructure/.env` local, nunca versionado. Em produção, preferir mecanismo de segredo do provedor ou arquivo protegido com permissões restritas.

## Publicação
1. CI executa testes e builds.
2. Imagens são publicadas em registro.
3. VPS baixa versões imutáveis identificadas por tag/commit.
4. Backup antes de migrações de risco.
5. Executar migrações Flyway.
6. Subir nova versão e validar health.
7. Manter procedimento de rollback.

## Backups
- `pg_dump` em formato custom ou estratégia equivalente.
- Criptografar antes de transferir para armazenamento externo.
- Definir RPO/RTO compatíveis com uso familiar.
- Testar restauração periodicamente.

## Observabilidade
- Health check.
- Logs estruturados.
- Alertas de indisponibilidade e falha de backup.
- Monitorar disco, memória, CPU e espaço do banco.
