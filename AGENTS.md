# AGENTS.md

Diretrizes gerais para agentes trabalhando no repositório **Joel Lima Advocacia**.

## Propósito e Contexto

Site institucional do escritório **Joel Lima Advocacia**, especializado em **Direito Civil e Previdenciário**.

A proposta do projeto é combinar **alta performance**, **estética sóbria e institucional** e **foco em conversão/contato**, transmitindo autoridade jurídica com uma experiência responsiva (_mobile-first_) e acessível. Entre os elementos centrais da proposta estão a apresentação visual da marca (como o _Puzzle Hero_), a exposição de conteúdos informativos (como destaques do Instagram `@joellimaadvocacia` e artigos) e canais diretos de atendimento (formulário e WhatsApp).

## Stack e Arquitetura

- **Base tecnológica**: Next.js (App Router), React, TypeScript e Tailwind CSS.
- **Organização por responsabilidades**:
  - `src/app/` — Rotas, layouts, metadados/SEO e Server Actions.
  - `src/components/` — Componentes reutilizáveis de interface e formulários.
  - `src/content/` — Conteúdo estruturado e dados institucionais centralizados, separados da camada visual.
  - `src/lib/` — Utilitários compartilhados.
  - `public/` — Ativos estáticos e imagens.

## Convenções e Padrões

- **Identidade visual**: Manter a paleta sóbria e corporativa do escritório (tons de verde e azul definidos nos tokens de tema em `src/app/globals.css`). Evitar cores fora da identidade institucional (como tons de roxo).
- **Conteúdo centralizado**: Manter informações institucionais, contatos, links e textos editoriais nos módulos de `src/content/` em vez de duplicá-los em componentes.
- **Server Components e Performance**:
  - Priorizar Server Components por padrão; restringir `"use client"` a componentes que realmente dependam de estado, efeitos ou APIs do navegador.
  - Evitar bibliotecas pesadas de animação no carregamento inicial e não ocultar elementos críticos (LCP) com `opacity: 0` antes da hidratação; preferir animações CSS leves com suporte a `prefers-reduced-motion: reduce`.
  - Evitar `priority`/preload em imagens ocultas por breakpoint e usar listeners de scroll com `{ passive: true }`.
- **TypeScript, ESLint e Formatação**:
  - Respeitar a tipagem estrita (`strict: true`), evitar `any` explícito, não deixar importações sem uso, escapar aspas em texto JSX (`&ldquo;`/`&rdquo;` ou `&quot;`) e usar o alias `@/*` para importações internas a partir de `src/*`.
  - Seguir a configuração oficial do ESLint para Next.js (`eslint.config.mjs`) integrada ao Prettier (`.prettierrc`, `.prettierignore` e `eslint-config-prettier`).
- **Formulários e Server Actions**: Validar entradas no servidor (ex.: com Zod) antes de processar ações.
- **Acessibilidade e Idioma**: Preservar foco visível (`:focus-visible`), semântica acessível e manter todo conteúdo voltado ao usuário, metadados e mensagens em **português do Brasil**.

## Comandos e Verificação

- `npm run dev` — Servidor de desenvolvimento.
- `npm run lint` — Verificação de lint (ESLint).
- `npm run format` — Formatação automática com Prettier.
- `npm run format:check` — Verificação de formatação sem alterar arquivos.
- `npm run build` — Build de produção e validação de tipos/rotas (requer acesso à rede quando `next/font/google` busca fontes externas).
- `npm run start` — Execução em modo de produção.

Antes de concluir alterações de código, valide com `npm run format:check`, `npm run lint` e `npm run build`.

### Auditoria de Navegador e Performance

- Ao medir performance (ex.: Lighthouse), execute sempre sobre o build de produção (`npm run build` + `npm run start`), nunca em `npm run dev`, e encerre o servidor ao terminar para liberar a porta.
- Caso o MCP `chrome-devtools` apresente bloqueio ou travamento na sessão, utilize o Lighthouse CLI com Google Chrome em modo headless (`--headless=new --no-sandbox --disable-setuid-sandbox --disable-dev-shm-usage` em ambiente de container).
