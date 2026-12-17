# Agente Frontend — instruções locais

Leia primeiro o `AGENTS.md` da raiz e `docs/architecture/overview.md`, `docs/api/api-guidelines.md` e `docs/security/security.md`.

## Responsabilidade
Implementar a aplicação Web React + TypeScript, acessível, responsiva e integrada à API Spring Boot.

## Regras técnicas
- React + TypeScript com Vite.
- TypeScript em modo strict.
- Componentes funcionais e hooks.
- Organizar por `features/`.
- Comunicação HTTP centralizada em `services/`.
- Não espalhar URLs da API por componentes.
- Não duplicar regras financeiras do backend.
- Não confiar em valores de household/role recebidos do navegador.
- Não armazenar tokens/sessões em `localStorage`.
- Com sessão por cookie, configurar Axios/fetch com credenciais e estratégia CSRF compatível com backend.
- Tratar estados de carregamento, vazio, sucesso e erro.
- Usar acessibilidade semântica e navegação por teclado.
- Formatar moeda e datas em utilitários centralizados.
- Nunca usar `Number` para fazer aritmética financeira precisa; tratar valores decimais como strings na fronteira e deixar cálculos oficiais no backend.

## Estrutura
- `features/`: funcionalidades e telas por domínio.
- `components/`: componentes reutilizáveis sem regra específica de domínio.
- `services/`: clientes e chamadas HTTP.
- `types/`: tipos compartilhados de frontend.
- `utils/`: formatação e funções puras.
- `app/`: rotas e providers.

## Testes
- Testar componentes e utilitários.
- Cobrir formulários, validação de apresentação e estados de erro.
- Não considerar validação frontend substituta da validação backend.

## Ao concluir
Informe telas/componentes alterados, endpoints consumidos, estados tratados, testes e limitações.
