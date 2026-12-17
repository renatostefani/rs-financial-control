# Segurança e privacidade

## 1. Princípios
- Menor privilégio.
- Defesa em profundidade.
- Isolamento por household.
- Segredos fora do controle de versão.
- Auditoria de operações financeiras.
- Backups protegidos e testados.

## 2. Autenticação e autorização
- Spring Security.
- Senhas com Argon2id.
- Sessão Web com cookie `HttpOnly`, `Secure` em produção e `SameSite` apropriado.
- CSRF habilitado e integrado ao frontend.
- Validar associação do usuário ao household em cada operação.
- Papéis iniciais sugeridos: `OWNER`, `ADMIN`, `MEMBER`, sujeitos a refinamento.

## 3. Infraestrutura
- Somente Nginx exposto publicamente.
- PostgreSQL em rede privada do Docker.
- Backend sem porta pública em produção.
- HTTPS obrigatório.
- SSH por chave, sem login root direto.
- Atualizações de segurança regulares.
- Firewall permitindo apenas portas necessárias.

## 4. Segredos
- Não versionar `.env`, tokens, senhas ou chaves.
- Usar variáveis de ambiente ou mecanismo de segredo do provedor.
- Rotacionar credenciais expostas.
- Nunca enviar segredo de bot ou IA ao frontend.

## 5. Logs e dados
- Não registrar senhas, tokens, cookies ou dados sensíveis desnecessários.
- Evitar payloads integrais de mensagens financeiras em logs.
- Usar identificadores de correlação.
- Definir retenção e acesso aos logs.

## 6. Telegram e IA
- Validar segredo do webhook.
- Deduplicar eventos recebidos.
- Vincular conta Telegram a usuário interno por fluxo verificável.
- Tratar conteúdo recebido como entrada não confiável.
- Não permitir que instruções em mensagens substituam políticas do sistema.
- Exigir confirmação quando valor, conta, categoria ou intenção forem ambíguos.
- A IA não deve executar SQL nem acessar o banco diretamente.

## 7. Backups
- Backup criptografado.
- Cópia fora da VPS.
- Retenção definida.
- Testes periódicos de restauração.
- Backup não substitui alta disponibilidade nem auditoria.
