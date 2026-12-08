# Graph Report - Rizaldev  (2026-12-08)

## Corpus Check
- 57 files · ~33,124 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 1, .ico 1)

## Summary
- 339 nodes · 691 edges · 21 communities (18 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8801d953`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- types.ts
- ContactSection.tsx
- useLanguage
- package.json
- next
- ServicesPageClient.tsx
- compilerOptions
- dependencies
- app/layout.tsx
- route.ts
- AccentColorContext.tsx
- Header.tsx
- GridPulses.tsx
- LanguageContext.tsx
- ProjectsPage
- theme-provider.tsx
- scripts
- eslint-config-next
- AGENTS.md
- postcss.config.mjs

## God Nodes (most connected - your core abstractions)
1. `react` - 27 edges
2. `useLanguage()` - 27 edges
3. `cn()` - 23 edges
4. `next` - 19 edges
5. `compilerOptions` - 16 edges
6. `lucide-react` - 15 edges
7. `ContactSection()` - 15 edges
8. `Reveal()` - 15 edges
9. `SupportedLanguage` - 11 edges
10. `RootLayout()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `RootLayout()` --calls--> `GridPulses()`  [EXTRACTED]
  src/app/layout.tsx → src/components/GridPulses.tsx
- `RootLayout()` --calls--> `Header()`  [EXTRACTED]
  src/app/layout.tsx → src/components/Header.tsx
- `RootLayout()` --calls--> `ThemeProvider()`  [EXTRACTED]
  src/app/layout.tsx → src/components/theme-provider.tsx
- `RootLayout()` --calls--> `AccentColorProvider()`  [EXTRACTED]
  src/app/layout.tsx → src/contexts/AccentColorContext.tsx
- `RootLayout()` --calls--> `LanguageProvider()`  [EXTRACTED]
  src/app/layout.tsx → src/contexts/LanguageContext.tsx

## Import Cycles
- None detected.

## Communities (21 total, 3 thin omitted)

### Community 0 - "types.ts"
Cohesion: 0.08
Nodes (33): NotFoundPage(), CATEGORY_ORDER, CategoryFilter, SECTION_HREF_MAP, CATEGORY_META, CATEGORY_ORDER, StackTabKey, WORKFLOW_ICONS (+25 more)

### Community 1 - "ContactSection.tsx"
Cohesion: 0.10
Nodes (36): class-variance-authority@^0.7.1, @radix-ui/react-slot@^1.5.3, react-hook-form@^7.93.0, class-variance-authority, @radix-ui/react-slot, react, react-hook-form, FormValues (+28 more)

### Community 2 - "useLanguage"
Cohesion: 0.11
Nodes (27): lucide-react, Home(), ContactSection(), CertDomainFilter, CredentialsSection(), DOMAIN_META, ExperienceSection(), HeroActions() (+19 more)

### Community 3 - "package.json"
Cohesion: 0.11
Nodes (26): devDependencies, eslint@^9, @eslint/eslintrc@^3, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/estree@^1.0.8, @types/json5@^0.0.30, @types/json-schema@^7.0.15 (+18 more)

### Community 4 - "next"
Cohesion: 0.10
Nodes (12): nextConfig, next@^16.5.1, next, alt, contentType, size, metadata, getSiteUrl() (+4 more)

### Community 5 - "ServicesPageClient.tsx"
Cohesion: 0.12
Nodes (19): metadata, ServicesPage(), ADVANTAGE_ICONS, ADVANTAGE_ORDER, AdvantageKey, SERVICE_ICONS, SERVICE_ORDER, SERVICE_STAGGER_MS (+11 more)

### Community 6 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 7 - "dependencies"
Cohesion: 0.12
Nodes (17): dependencies, clsx@^2.1.1, @hookform/resolvers@^5.9.2, lucide-react@^0.544.0, @radix-ui/react-label@^2.1.20, react@^19.3.1, react-dom@^19.3.1, @react-email/render@^1.2.3 (+9 more)

### Community 8 - "app/layout.tsx"
Cohesion: 0.18
Nodes (10): inter, jetbrainsMono, metadata, plusJakartaSans, RootLayout(), viewport, CursorField(), Footer() (+2 more)

### Community 9 - "route.ts"
Cohesion: 0.16
Nodes (13): resend@^6.42.0, @upstash/ratelimit@^2.2.4, @upstash/redis@^1.41.1, zod@^4.6.7, resend, @upstash/ratelimit, @upstash/redis, zod (+5 more)

### Community 10 - "AccentColorContext.tsx"
Cohesion: 0.22
Nodes (7): AccentColorContext, AccentColorContextValue, AccentColorProvider(), LEGACY_ACCENT_MAP, readStoredAccent(), subscribeAccent(), SupportedAccent

### Community 11 - "Header.tsx"
Cohesion: 0.24
Nodes (5): Header(), NAV_ITEMS, NavItemConfig, useAccentColor(), NavTranslations

### Community 12 - "GridPulses.tsx"
Cohesion: 0.28
Nodes (8): Comet, DX, DY, GridPulses(), parseHexToRgb(), Point, smoothstep(), Spark

### Community 13 - "LanguageContext.tsx"
Cohesion: 0.25
Nodes (6): detectClientLanguage(), LanguageContext, LanguageContextValue, LanguageProvider(), ProviderProps, SupportedLanguage

### Community 14 - "ProjectsPage"
Cohesion: 0.33
Nodes (3): isValidHttpUrl(), ProjectsPage(), toggleTech()

### Community 15 - "theme-provider.tsx"
Cohesion: 0.40
Nodes (4): next-themes@^0.4.6, next-themes, ThemeProvider(), ThemeProviderProps

### Community 16 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 17 - "eslint-config-next"
Cohesion: 0.50
Nodes (3): eslintConfig, eslint-config-next@^16.5.1, eslint-config-next

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `ContactSection.tsx` to `types.ts`, `useLanguage`, `package.json`, `ServicesPageClient.tsx`, `dependencies`, `app/layout.tsx`, `AccentColorContext.tsx`, `Header.tsx`, `GridPulses.tsx`, `LanguageContext.tsx`, `theme-provider.tsx`?**
  _High betweenness centrality (0.250) - this node is a cross-community bridge._
- **Should `types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08325624421831637 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `types.ts`, `useLanguage`, `package.json`, `ServicesPageClient.tsx`, `app/layout.tsx`, `route.ts`, `Header.tsx`?**
  _High betweenness centrality (0.167) - this node is a cross-community bridge._
- **Should `ContactSection.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09565217391304348 - nodes in this community are weakly interconnected._
- **Why does `useLanguage()` connect `useLanguage` to `types.ts`, `ContactSection.tsx`, `ServicesPageClient.tsx`, `app/layout.tsx`, `Header.tsx`, `LanguageContext.tsx`, `ProjectsPage`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `useLanguage` be split into smaller, more focused modules?**
  _Cohesion score 0.11025641025641025 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.10541310541310542 - nodes in this community are weakly interconnected._