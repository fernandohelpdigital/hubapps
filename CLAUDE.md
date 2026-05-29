# CLAUDE.md — HUBAPPS

> Marketplace de apps para franqueados HelpDigital.
> Repo: https://github.com/fernandohelpdigital/hubapps
> Última atualização: 2026-05-29

---

## 🔴 REGRA #1 — DUAL WORKFLOW LOVABLE + CLAUDE CODE

Esse projeto é editado em **dois lugares simultaneamente**: Lovable (visual/AI no browser) e Claude Code (terminal/local). Lovable comita direto em `main` no GitHub. Claude Code também. Se você não sincronizar, você sobrescreve trabalho do outro.

### Antes de QUALQUER mudança neste repo:

```bash
git pull --rebase origin main
```

Faça isso:
1. Toda vez que abrir o projeto numa nova sessão
2. Antes de começar um bloco de edições
3. Antes de commitar/push, se a sessão ficou aberta mais de ~10 min

### Sinais de que o Lovable mexeu enquanto você não estava olhando:
- `git status` mostra `Your branch is behind origin/main by N commits`
- Arquivos em `.lovable/` mudaram (especialmente `plan.md`)
- Commits no GitHub assinados como `lovable-dev[bot]`

### Quando der conflito:
- **Não desfaça mudanças do Lovable sem perguntar ao Fernando.** O Lovable pode estar refletindo decisão de design que ele tomou no browser.
- Resolver conflito é preferível a `git reset --hard`.

---

## Stack

- **Frontend**: Vite 5 + React 18 + TypeScript + shadcn-ui (Radix) + Tailwind 3 + Framer Motion 12
- **Roteamento**: React Router 6 (com future flags `v7_startTransition` e `v7_relativeSplatPath`)
- **Estado servidor**: TanStack Query 5
- **Forms**: react-hook-form + zod
- **Auth + DB**: Supabase (projeto `lvzkrlflczalhtlklqlw` em `.env`)
- **Edge Functions**: 1 ativa — `capture-lead` em `supabase/functions/`
- **Fontes**: `@fontsource/plus-jakarta-sans` (sans) e `@fontsource/space-mono` (mono) — importadas em `src/main.tsx`
- **Testes**: Vitest + Testing Library (rodar com `npm test`)
- **Origem visual**: Lovable (mantém `.lovable/plan.md` no repo)

---

## Marca HelpDigital

> ⚠️ Esta é a verdade ATUAL. O `.lovable/plan.md` descreve uma fase anterior do design (Things-style sem laranja). A decisão atual reverteu para marca HelpDigital tradicional.

| Token | Valor | Onde |
|---|---|---|
| Laranja (CTA, ícones) | `#f7941d` → HSL `30 93% 54%` | `--brand-orange`, `--cta` |
| Hover laranja | HSL `30 93% 44%` | `--cta-hover` |
| Navy (hero, texto forte) | `#1f2a44` → HSL `220 35% 18%` | `--navy` |
| Grafite (texto secundário) | HSL `220 9% 27%` | `--graphite` |
| Tipografia sans | Plus Jakarta Sans | `fontFamily.sans` |
| Tipografia mono | Space Mono | `fontFamily.mono` |

**Regras de copy** (do CLAUDE.md global):
- Máximo 28 palavras por frase
- Voz ativa
- 1 CTA por peça
- Sem markdown, sem em dashes, sem buzzwords

---

## Estrutura

```
src/
  pages/
    Index.tsx              # Landing pública
    IASobDemanda.tsx       # /ia-sob-demanda
    ResetPassword.tsx      # /reset-password
    ninjaone/              # /ninjaone, /ninjaone/planos
    helperp/               # /helperp
    buscaleads/            # /buscaleads
    dashboard/             # protegido por ProtectedRoute
      franqueado/          # role: franqueado
      comercial/           # role: profissional_ti
      admin/               # role: admin
  components/
    Hero, Header, Footer, AppCard, AppsGrid, AppModal, etc.
    auth/                  # AuthModal, LeadCaptureModal
    dashboard/             # ProtectedRoute, DashboardLayout
    ninjaone/              # NinjaOneHeader, NinjaOneFooter, NinjaOneLeadModal
    ui/                    # shadcn primitives
  hooks/
    useAuth.tsx            # Supabase auth + perfil + roles
  integrations/
    supabase/              # client + types gerados
  data/
    apps.ts                # catálogo de apps
supabase/
  migrations/              # SQL versionado
  functions/capture-lead/  # edge function
```

---

## Convenções importantes

### Auth
- 3 roles: `franqueado`, `profissional_ti` (comercial), `admin`. Admin acessa tudo.
- `ProtectedRoute` redireciona para `/?auth=login&from=<path>` quando não autenticado. `Header` detecta a query, abre `AuthModal` automaticamente e redireciona de volta ao `from` após login.
- Não há rota `/login` dedicada — só modal.

### Scroll-reveal animations
- Todo `framer-motion` com `initial={{opacity:0}}` ou `whileInView` é coberto por fallback global:
  - `main.tsx` aplica `html[data-reveal-all="true"]` após 600ms
  - `index.css` força `opacity:1; transform:none` em `[style*="opacity: 0"]` quando `prefers-reduced-motion`, `@media print` ou `data-reveal-all`
  - `App.tsx` usa `<MotionConfig reducedMotion="user">`
- **Não remova esses fallbacks.** Bots de SEO/screenshot não scrollam — sem eles, conteúdo abaixo da dobra fica invisível em previews sociais e Lighthouse.

### Cor & tema
- Sempre via CSS var em `src/index.css` (`hsl(var(--brand-orange))`) — nunca hardcoded hex.
- `--dark` no CSS está repurposed para Cloud Gray claro (não navy). Use `--navy` para fundo escuro.

### Tailwind config
- `container max-w: 900px` (default da landing)
- Mas seções específicas podem expandir para `max-w-[1200px]` (ex: AppsGrid com 3 cols em desktop).
- Numeric spacing utilities: `gap-20px`, `p-card`, `py-section`, etc. (ver `tailwind.config.ts:spacing`).

### Supabase
- Migrations em arquivos versionados (`supabase/migrations/AAAAMMDDHHMMSS_*.sql`).
- RLS é responsabilidade do migration — auditar antes de criar tabela nova.
- Cliente em `src/integrations/supabase/client.ts`, types gerados em `src/integrations/supabase/types.ts`.

### Commit messages
- Português brasileiro
- Imperativo: "Adiciona", "Corrige", "Padroniza"
- Body explicando o **porquê**, não apenas o quê
- Footer `Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>` quando Claude editou

---

## Comandos comuns

```bash
# Subir dev
npm run dev                # http://127.0.0.1:8080 (localhost às vezes resolve IPv6 e falha — usar 127.0.0.1)

# Build + preview
npm run build
npm run preview

# Testes
npm test
npm run test:watch

# Lint
npm run lint

# Auditoria
npm audit
npm audit fix              # safe
# npm audit fix --force    # CUIDADO: upgrada vite para 8.x (breaking)
```

---

## Decisões registradas

| Data | Decisão | Por quê |
|---|---|---|
| 2026-05-29 | Revertido para marca HelpDigital tradicional (laranja `#f7941d` + Plus Jakarta Sans) | `.lovable/plan.md` propunha visual Things-style clean sem laranja; Fernando pediu retorno à identidade HelpDigital |
| 2026-05-29 | Scroll-reveal com fallback global `data-reveal-all` | SEO crawlers e screenshots não disparavam IntersectionObserver, deixando páginas como `/ia-sob-demanda` aparentemente vazias |
| 2026-05-29 | Auth modal abre via query `?auth=login` | `ProtectedRoute` antes redirecionava silenciosamente para `/` — usuários com link direto não sabiam por que estavam na landing |
| 2026-05-29 | NinjaOne header co-branded HelpDigital × NinjaOne em tema light | Identidade de portal HelpDigital precisa permanecer visível mesmo em página de produto white-label |

---

## Bugs conhecidos / dívidas

- **2 vulns moderate em esbuild via vite** — só com `vite@8` (breaking). Aguardar amadurecer.
- **Grid em página de apps**: continua sem 12º slot CTA "Sugerir app" (idea no REPORT do dogfood inicial).
- **Páginas NinjaOne**: ainda tem gaps grandes entre seções (espaçamento generoso) — pode ser refinado.
- **Dashboards não testados em sessão dogfood** — precisam credencial seed.
- **CAF é um projeto separado** em `../CAF/` — não misturar componentes.

---

## Referências externas

- Repo: https://github.com/fernandohelpdigital/hubapps
- Lovable Project: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID *(atualizar)*
- Supabase project: `lvzkrlflczalhtlklqlw` (apps.helpdigitalti.com.br)
- Marca/copy/CLAUDE global: `~/.claude/CLAUDE.md`
