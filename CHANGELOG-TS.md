# Changelog - Migração TypeScript

Todas as mudanças notáveis relacionadas à migração TypeScript serão documentadas neste arquivo.

## [PR-1] Infraestrutura TypeScript - 2025-10-01

### ✨ Adicionado

#### Configurações Base
- ✅ `tsconfig.json` com configurações otimizadas para Preact
- ✅ `env.d.ts` com declarações de tipos globais (Vite, CSS Modules, Assets)
- ✅ `.eslintrc.cjs` configurado para TypeScript + Preact
- ✅ `.prettierrc.json` para formatação consistente

#### Dependências
- `typescript@^5.7.3`
- `@types/node@^22.10.6`
- `@typescript-eslint/parser@^8.20.0`
- `@typescript-eslint/eslint-plugin@^8.20.0`
- `eslint-config-prettier@^9.1.0`
- `eslint-plugin-import@^2.31.0`
- `eslint-plugin-react@^7.37.3`
- `prettier@^3.4.2`
- `zod@^3.24.1`

#### Scripts
- `npm run typecheck` - Verifica tipos sem emitir arquivos

#### Migrações
- ✅ `src/store/index.js` → `src/store/index.ts`
  - Exporta `RootState` e `AppDispatch` para uso tipado
- ✅ `src/features/shared/hooks/` consolidados em `index.ts`
  - `useAppDispatch` tipado com `AppDispatch`
  - `useAppSelector` tipado com `TypedUseSelectorHook<RootState>`
- ✅ `src/components/ProtectedRoute.jsx` → `ProtectedRoute.tsx`
  - Interface `ProtectedRouteProps` definida
  - Props tipadas com `ComponentChildren` do Preact

#### Documentação
- ✅ `TYPESCRIPT-MIGRATION.md` - Guia completo de migração
  - Visão geral e objetivos
  - Estrutura de types por feature
  - Ordem de migração por PRs
  - Convenções de código
  - Scripts disponíveis
  - Checklist por PR
  - Troubleshooting

### 🔧 Modificado

#### Configuração de Build
- `vite.config.js` atualizado com aliases TypeScript:
  - `@components/*`
  - `@features/*`
  - `@shared/*`
  - `@store/*`
  - `@theme/*`
- Extensões de resolução incluem `.ts` e `.tsx`

#### package.json
- Scripts `lint` e `lint:fix` agora suportam `.ts` e `.tsx`
- Adicionado script `typecheck`

#### Imports Atualizados
- Todos os imports de `useAppDispatch.js` → `hooks/index`
- Todos os imports de `useAppSelector.js` → `hooks/index`
- Arquivos afetados:
  - `src/features/auth/hooks/useAuth.js`
  - `src/features/pokemon/hooks/usePokemon.js`
  - `src/features/pokemon/hooks/useFavorites.js`
  - `src/features/pokemon/hooks/useComparison.js`
  - `src/features/pokemon/pages/PokemonDetailsPage.jsx`
  - `src/components/layout/Sidebar.jsx`
  - `src/features/shared/hooks/useTheme.js`
  - `src/features/shared/index.js`
  - `src/test/redux-mock.js`

### 🗑️ Removido

- `src/features/shared/hooks/useAppDispatch.js` (consolidado em `index.ts`)
- `src/features/shared/hooks/useAppSelector.js` (consolidado em `index.ts`)
- `src/features/shared/hooks/index.js` (substituído por `index.ts`)
- `src/components/ProtectedRoute.jsx` (migrado para `.tsx`)

### ✅ Testes

- ✅ `npm run typecheck` - Passou sem erros
- ✅ `npm run build` - Build de produção bem-sucedido
- ✅ `npm run test:unit` - 11 testes passando (2 suites)

### 📊 Métricas

- **Arquivos TypeScript criados:** 5
- **Arquivos migrados:** 3
- **Arquivos JavaScript atualizados:** 9
- **Dependências adicionadas:** 10
- **Aliases configurados:** 6
- **Linhas de documentação:** ~700

### 🎯 Próximos Passos (PR-2)

1. Criar types compartilhados em `shared/types/`
2. Migrar HTTP client para TypeScript
3. Tipar `uiSlice` do Redux
4. Migrar hook `useTheme` para TypeScript

---

## Status da Migração

| Feature | Status | Progresso |
|---------|--------|-----------|
| 🔧 Infra | ✅ Completo | 100% |
| 🌐 Shared | 🚧 Próximo | 0% |
| 🔐 Auth | ⏳ Planejado | 0% |
| 🎮 Pokemon | ⏳ Planejado | 0% |
| 🌍 i18n | ⏳ Planejado | 0% |
| 🎨 Theme | ⏳ Planejado | 0% |

### Legenda
- ✅ Completo
- 🚧 Em andamento
- ⏳ Planejado
- ❌ Bloqueado

---

**Última atualização:** 01/10/2025
