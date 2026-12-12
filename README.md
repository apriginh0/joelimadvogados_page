# Joel Lima Advocacia — Site Institucional

Site institucional do escritório **Joel Lima Advocacia** (`OAB/PE 57.976`), especializado em **Direito Previdenciário e Direito Civil**, com sede em Floresta-PE e atendimento consultivo digital.

## Stack Principal

- **Next.js (App Router)** + **React** + **TypeScript**
- **Tailwind CSS v4** + `@tailwindcss/typography`
- **Validação e Segurança**: Server Actions com Zod, Honeypot anti-bot, Rate Limit por IP, pré-triagem de WhatsApp no servidor (sem expor link `wa.me` estático a scrapers) e headers HTTP de segurança
- **Qualidade e CI**: ESLint, Prettier, Husky + `lint-staged`, Vitest e GitHub Actions

## Configuração Local

1. Instale as dependências:
   ```bash
   npm install
   ```
2. (Opcional) Copie `.env.example` para `.env.local` e preencha `RESEND_API_KEY` para ativar o disparo real de e-mails pelo Resend:
   ```bash
   cp .env.example .env.local
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

## Scripts Disponíveis

- `npm run dev` — Servidor de desenvolvimento (`http://localhost:3000`)
- `npm run typecheck` — Verificação estrita de tipos TypeScript
- `npm run lint` — Verificação de código com ESLint
- `npm run format` / `npm run format:check` — Formatação e verificação com Prettier
- `npm run build` — Build otimizado de produção
- `npm run start` — Servidor de produção
- `npm test` — Executa o build de produção e a suíte completa de testes (unitários e smoke HTTP) com Vitest
