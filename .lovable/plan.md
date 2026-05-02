## Objetivo

Substituir a identidade visual atual (laranja + azul-marinho + Plus Jakarta/Space Mono) por um design clean e bright inspirado no Things — branco, cinzas frios, azul Ocean, system font e cantos arredondados — em todo o projeto (landing, HelpERP, NinjaOne, dashboards). O laranja `#e5682b` permanece apenas dentro dos arquivos de logo (`logo-escura.png` / `logo-branca.png`); nenhum outro elemento da UI usará laranja.

## Princípios visuais (DESIGN.md)

- **Paleta UI**: bg `#ffffff`, cards `#f2f5f7`, borders `#dfe3e8`, texto `#303336` / `#44474b`, links/ícones `#2576eb`, botão CTA `#4f91fb`, hover `#5c9cf5`.
- **Tipografia**: system font (`ui-sans-serif`). Escala: 13/16/18/24/36px. Pesos 400/600/700/800.
- **Raios**: cards 18px, inputs/botões 6px, ícones 3px, hero-label 12.8px.
- **Layout**: max-width 900px centralizado, gap entre seções 48px, padding de card 18px.
- **Sombra**: uma única — `rgba(0,0,0,0.1) 0 2px 8px 0, rgba(0,0,0,0.1) 0 0 2px 0`.
- **Sem gradientes vibrantes, sem hover translate-y agressivos, sem backdrop blurs decorativos.**

## Mudanças por área

### 1. Tokens globais (`src/index.css` + `tailwind.config.ts`)
- Reescrever variáveis HSL: `--primary` → Ocean Blue, `--background` → branco, `--surface`/`--card` → Cloud Gray, `--border` → Frost Border, `--foreground` → Midnight Ink.
- Remover `--primary-dark` laranja, `--dark` navy, gradientes (`--gradient-hero`, `--gradient-primary`, `--gradient-radial`), `--ninjaone-*`.
- Trocar `--radius` para 18px (cards) e adicionar utilitários `rounded-button` (6px), `rounded-icon` (3px).
- Substituir `font-family` por `ui-sans-serif, system-ui, -apple-system, ...`. Remover `@fontsource/plus-jakarta-sans` e `@fontsource/space-mono` do CSS.
- Substituir todas as sombras (`--shadow-md/lg/xl/primary`) por uma única `--shadow-sm` do Things.
- Remover classes `.btn-primary-gradient`, `.hero-gradient`, `.glass`, `.font-logo`, animações `counter-pulse` exageradas.

### 2. Landing principal (`/`)
- `Header.tsx`: barra branca minimalista, links Storm Gray inativos / Ocean Blue ativos, font-weight 600 15px. Logo `logo-escura.png` mantido (única fonte de laranja).
- `Hero.tsx`: layout centralizado max-w-[900px], headline 36px/800, subtext 18px/400 Charcoal, CTA azul `#4f91fb` com `rounded-md` 6px, padding 7px 17px. Remover gradiente hero.
- `AppsGrid.tsx` + `AppCard.tsx`: cards com `bg-cloud-gray` (#f2f5f7), radius 18px, padding 18px, sombra única no hover. Ícone do app em quadrado `rounded-[3px]` Ocean Blue (substitui o `bg-primary-dark` laranja). Badge "demo disponível" em azul claro.
- `AboutSection.tsx`, `Footer.tsx`, `BenefitCard.tsx`: mesma paleta clean, sem gradientes.

### 3. HelpERP (`src/pages/helperp/*`)
- Substituir todas as cores hardcoded `#0d2137`, `#1a3150`, `#f7941d`, `#28a745`, `#f5f7f9` pelos tokens do novo sistema (`text-midnight-ink`, `bg-cloud-gray`, `bg-action-button-blue`, `text-ocean-blue`).
- `HelpERPHero`, `HelpERPCTA`, `HelpERPFooter`: trocar bg dark navy + gradiente laranja por seções brancas/cloud-gray com CTA Ocean Blue.
- `HelpERPPlans`: card destaque usa borda `#2576eb` em vez de `#f7941d`; badges de margem em azul claro.
- `HelpERPDemo`: card cloud-gray, botão Ocean Blue.
- Logo `logo-helperp.png` permanece como é (única fonte de cor de marca HelpERP).

### 4. NinjaOne (`src/pages/ninjaone/*`, `src/components/ninjaone/*`)
- Aplicar mesma paleta. Remover `--ninjaone-*` tokens e o gradient especial.
- Logo NinjaOne mantido nas imagens; UI ao redor passa a ser branco/azul Ocean.
- `NinjaOneHeader`, `NinjaOneFooter`, `NinjaOneLeadModal`, calculadora: cards cloud-gray, inputs com border frost, botões action-blue.

### 5. Dashboards (admin / franqueado / comercial)
- `DashboardLayout`, `StatsCard`, `DataTable`, `ProtectedRoute`: aplicar tokens novos automaticamente (já usam `bg-card`, `text-foreground`, `border`, `text-primary`).
- `EditFranqueadoModal`, `EditLeadModal`, `EditProfileModal`, `ProjectForm`: confirmar que inputs herdam o novo radius 6px, border `frost-border`.

### 6. Modais e formulários compartilhados
- `AuthModal`, `LeadCaptureModal`, `SimpleLeadModal`: inputs `bg-white` / border `#dfe3e8` / radius 6px / padding 8px. Botão primário `#4f91fb`.

### 7. Limpeza
- Remover imports `@fontsource/plus-jakarta-sans` e `@fontsource/space-mono` em `src/index.css` (e do `package.json` se nada mais consumir).
- Remover `font-logo` do tailwind e ocorrências em headers/footers.
- Remover classe `.btn-whatsapp` ou recolorir para Ocean Blue (não verde).

## Detalhes técnicos

```text
src/index.css
  ├─ :root { ... } reescrito com paleta Things em HSL
  ├─ remove @import fontsource
  ├─ remove .hero-gradient / .btn-primary-gradient / .glass / .font-logo
  └─ adiciona shadow-things única

tailwind.config.ts
  ├─ fontFamily.sans = ['ui-sans-serif', ...]
  ├─ remove fontFamily.logo
  ├─ borderRadius.lg = 18px, .md = 6px, .sm = 3px
  ├─ boxShadow: { things: '0 2px 8px 0 rgba(0,0,0,0.1), 0 0 2px 0 rgba(0,0,0,0.1)' }
  └─ remove keyframes counter-pulse (mantém fade-up)

Componentes a editar (16):
  Header, Hero, AppsGrid, AppCard, AboutSection, Footer, BenefitCard,
  AppModal, AuthModal, LeadCaptureModal, SimpleLeadModal,
  HelpERPHero, HelpERPCTA, HelpERPPlans, HelpERPDemo, HelpERPFooter,
  HelpERPNumbers, HelpERPMath, HelpERPSimulator, HelpERPForWho,
  HelpERPFeatures, HelpERPFAQ, HelpERPWhy,
  NinjaOneHeader, NinjaOneFooter, NinjaOneLeadModal,
  ninjaone/Index, ninjaone/Planos
```

Estratégia: o grosso do trabalho é em **`src/index.css` + `tailwind.config.ts`** (tokens). Componentes que já usam tokens (`bg-primary`, `text-foreground`, `bg-card`, `border`) atualizam automaticamente. Os componentes HelpERP e NinjaOne usam cores hardcoded e precisam de substituição manual.

## Atualizações de memória após implementar

- Reescrever Core memory: `Primary Ocean Blue #2576eb / CTA #4f91fb. Cards cloud-gray #f2f5f7. system font ui-sans-serif. Laranja só dentro dos logos.`
- Atualizar `mem://design/paleta-de-cores`, `mem://design/tipografia`, `mem://design/efeitos-visuais`, `mem://design/icones-padronizacao` (ícones agora usam Ocean Blue, não `bg-primary-dark` laranja), `mem://design/ninjaone-identidade-visual`, `mem://features/helperp-landing-page`.

## Fora do escopo

- Não alterar lógica de captura de leads, RLS, edge functions, dashboards (apenas estilos).
- Não trocar imagens de logo (continuam laranja).
- Não mudar conteúdo textual.

## Riscos

- Volume grande de arquivos HelpERP/NinjaOne com cores hardcoded — exige varredura cuidadosa para não deixar restos do esquema laranja/navy antigo.
- Memória atual proíbe "generic AI aesthetics"; este novo design é minimalista mas deliberado (Things/Linear-like), então a memória será reescrita para refletir a nova diretriz e evitar que futuros loops revertam.
