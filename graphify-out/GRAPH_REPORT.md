# Graph Report - Rizaldev  (2026-12-09)

## Corpus Check
- 57 files · ~32,870 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .ico 1)

## Summary
- 336 nodes · 688 edges · 17 communities (14 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6a7609a3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- types.ts
- ContactSection.tsx
- useLanguage
- package.json
- opengraph-image.tsx
- lucide-react
- compilerOptions
- dependencies
- app/layout.tsx
- route.ts
- Header.tsx
- ProjectsSection.tsx
- scripts
- eslint-config-next
- postcss.config.mjs

## God Nodes (most connected - your core abstractions)
1. `useLanguage()` - 27 edges
2. `react` - 27 edges
3. `cn()` - 23 edges
4. `next` - 19 edges
5. `compilerOptions` - 16 edges
6. `ContactSection()` - 15 edges
7. `Reveal()` - 15 edges
8. `lucide-react` - 15 edges
9. `SupportedLanguage` - 11 edges
10. `Header()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `Home()` --calls--> `ContactSection()`  [EXTRACTED]
  src/app/page.tsx → src/components/ContactSection.tsx
- `ContactSection()` --calls--> `Reveal()`  [EXTRACTED]
  src/components/ContactSection.tsx → src/components/Reveal.tsx
- `ContactSection()` --calls--> `useLanguage()`  [EXTRACTED]
  src/components/ContactSection.tsx → src/contexts/LanguageContext.tsx
- `RootLayout()` --calls--> `Header()`  [EXTRACTED]
  src/app/layout.tsx → src/components/Header.tsx
- `Header()` --calls--> `useLanguage()`  [EXTRACTED]
  src/components/Header.tsx → src/contexts/LanguageContext.tsx

## Import Cycles
- None detected.

## Communities (17 total, 3 thin omitted)

### Community 0 - "types.ts"
Cohesion: 0.07
Nodes (33): nextConfig, next, metadata, ServicesPage(), SECTION_HREF_MAP, ADVANTAGE_ICONS, ADVANTAGE_ORDER, AdvantageKey (+25 more)

### Community 1 - "ContactSection.tsx"
Cohesion: 0.09
Nodes (37): class-variance-authority@^0.7.1, @radix-ui/react-slot@^1.5.3, react-hook-form@^7.93.0, class-variance-authority, @radix-ui/react-slot, react, react-hook-form, ContactSection() (+29 more)

### Community 2 - "useLanguage"
Cohesion: 0.10
Nodes (26): NotFoundPage(), Home(), CertDomainFilter, CredentialsSection(), DOMAIN_META, ExperienceSection(), ProjectsSection(), handleCarouselKeyDown() (+18 more)

### Community 3 - "package.json"
Cohesion: 0.11
Nodes (26): devDependencies, eslint@^9, @eslint/eslintrc@^3, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/estree@^1.0.8, @types/json5@^0.0.30, @types/json-schema@^7.0.15 (+18 more)

### Community 4 - "opengraph-image.tsx"
Cohesion: 0.40
Nodes (3): alt, contentType, size

### Community 5 - "lucide-react"
Cohesion: 0.28
Nodes (11): lucide-react, HeroActions(), choreoStyle(), HeroSection(), getHeroTranslation(), getHeroWhatsAppHref(), HERO_INITIALS, HERO_SECONDARY_HREF (+3 more)

### Community 6 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 7 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, clsx@^2.1.1, @hookform/resolvers@^5.9.2, lucide-react@^0.544.0, next@^16.5.1, @radix-ui/react-label@^2.1.20, react@^19.3.1, react-dom@^19.3.1 (+10 more)

### Community 8 - "app/layout.tsx"
Cohesion: 0.06
Nodes (31): inter, jetbrainsMono, metadata, plusJakartaSans, RootLayout(), viewport, metadata, CursorField() (+23 more)

### Community 9 - "route.ts"
Cohesion: 0.16
Nodes (13): resend@^6.42.0, @upstash/ratelimit@^2.2.4, @upstash/redis@^1.41.1, zod@^4.6.7, resend, @upstash/ratelimit, @upstash/redis, zod (+5 more)

### Community 10 - "Header.tsx"
Cohesion: 0.11
Nodes (14): next-themes@^0.4.6, next-themes, Header(), NAV_ITEMS, NavItemConfig, AccentColorContext, AccentColorContextValue, AccentColorProvider() (+6 more)

### Community 14 - "ProjectsSection.tsx"
Cohesion: 0.14
Nodes (13): CATEGORY_ORDER, CategoryFilter, isValidHttpUrl(), ProjectsPage(), toggleTech(), CarouselFilterKey, isValidHttpUrl(), baseProjects (+5 more)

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

- **Why does `react` connect `ContactSection.tsx` to `types.ts`, `useLanguage`, `package.json`, `lucide-react`, `dependencies`, `app/layout.tsx`, `Header.tsx`, `ProjectsSection.tsx`?**
  _High betweenness centrality (0.253) - this node is a cross-community bridge._
- **Should `types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07312925170068027 - nodes in this community are weakly interconnected._
- **Why does `next` connect `types.ts` to `package.json`, `opengraph-image.tsx`, `dependencies`, `app/layout.tsx`, `route.ts`, `Header.tsx`, `ProjectsSection.tsx`?**
  _High betweenness centrality (0.169) - this node is a cross-community bridge._
- **Should `ContactSection.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0935374149659864 - nodes in this community are weakly interconnected._
- **Why does `useLanguage()` connect `useLanguage` to `types.ts`, `ContactSection.tsx`, `lucide-react`, `app/layout.tsx`, `Header.tsx`, `ProjectsSection.tsx`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `useLanguage` be split into smaller, more focused modules?**
  _Cohesion score 0.09759759759759759 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.10541310541310542 - nodes in this community are weakly interconnected._