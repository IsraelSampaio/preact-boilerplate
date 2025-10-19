# 🚀 Guia de Migração TypeScript

Este documento descreve a estratégia de migração incremental de JavaScript para TypeScript no projeto Pokémon Preact App.

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Configurações](#configurações)
- [Estrutura de Types](#estrutura-de-types)
- [Ordem de Migração](#ordem-de-migração)
- [Convenções](#convenções)
- [Scripts Disponíveis](#scripts-disponíveis)
- [Checklist por PR](#checklist-por-pr)
- [Troubleshooting](#troubleshooting)

---

## Visão Geral

### Objetivos

✅ **Migração incremental** sem quebrar a build
✅ **Tipagem forte** de componentes, hooks, serviços e Redux
✅ **DTOs convertidos** em types/interfaces reutilizáveis
✅ **Inferência de tipos** para melhor DX
✅ **Strictness progressiva** por feature

### Status Atual

| Componente | Status |
|------------|--------|
| ⚙️ Infraestrutura | ✅ Completo |
| 🔧 Configurações | ✅ Completo |
| 📦 Store Tipado | ✅ Completo |
| 🪝 Hooks Compartilhados | ✅ Completo |
| 🛡️ ProtectedRoute | ✅ Completo |
| 🌐 Shared Types | 🚧 Em andamento |
| 🔐 Auth Types | 🚧 Próximo |
| 🎮 Pokemon Types | 🚧 Próximo |
| 🌍 i18n Tipado | 🚧 Próximo |
| 🎨 Theme Tipado | 🚧 Próximo |

---

## Configurações

### tsconfig.json

Principais configurações aplicadas:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "jsx": "react-jsx",
    "jsxImportSource": "preact",
    "allowJs": true,           // ← Permite JS durante migração
    "strict": true,            // ← Strictness ativada
    "noImplicitAny": false,    // ← Flexibilidade inicial
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@components/*": ["src/components/*"],
      "@features/*": ["src/features/*"],
      "@shared/*": ["src/features/shared/*"],
      "@store/*": ["src/store/*"],
      "@theme/*": ["src/theme/*"]
    }
  }
}
```

### Aliases Configurados

| Alias | Caminho | Uso |
|-------|---------|-----|
| `@/*` | `src/*` | Importações gerais |
| `@components/*` | `src/components/*` | Componentes globais |
| `@features/*` | `src/features/*` | Features |
| `@shared/*` | `src/features/shared/*` | Utilitários compartilhados |
| `@store/*` | `src/store/*` | Redux store |
| `@theme/*` | `src/theme/*` | Theme MUI |

### ESLint + Prettier

Configurado para TypeScript + React/Preact:
- `@typescript-eslint/parser`
- `@typescript-eslint/eslint-plugin`
- Regras customizadas para Preact (suporte a `class` prop)
- Import ordering automático

---

## Estrutura de Types

### Arquitetura Feature-Based

Para cada feature, criamos tipos organizados por camada:

```
src/features/<feature>/
  types/
    domain/        # Entidades de negócio
    api/           # Requests/Responses de API
    state/         # Redux state types
    components/    # Props de componentes
    index.ts       # Re-exports centralizados
  schemas/         # Validação Zod (opcional)
    <feature>.ts
```

### Exemplo: Feature Auth

```typescript
// features/auth/types/domain/user.ts
export type UserId = string;
export type UserRole = "admin" | "editor" | "viewer";

export interface User {
  id: UserId;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  createdAt: string;
  lastLogin?: string;
}
```

```typescript
// features/auth/types/api/login.ts
import type { User } from "../domain/user";

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface LoginResponse {
  token: string;
  refreshToken: string;
  user: User;
  expiresIn: number;
}
```

```typescript
// features/auth/types/state/authState.ts
import type { User } from "../domain/user";

export type AuthStatus = "idle" | "loading" | "authenticated" | "error";

export interface AuthState {
  status: AuthStatus;
  user: User | null;
  error?: string;
}
```

### Exemplo: Feature Pokemon

```typescript
// features/pokemon/types/domain/pokemon.ts
export type PokemonId = number;
export type PokemonType = "grass" | "fire" | "water" | "electric" | string;

export interface Pokemon {
  id: PokemonId;
  name: string;
  sprites: PokemonSprites;
  types: PokemonType[];
  stats: PokemonStats;
  height: number;
  weight: number;
}

export interface PokemonSprites {
  front_default: string;
  front_shiny?: string;
  back_default?: string;
  back_shiny?: string;
}

export interface PokemonStats {
  hp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
}
```

---

## Ordem de Migração

### PR 1: Infra ✅ **COMPLETO**

- [x] tsconfig.json
- [x] env.d.ts
- [x] .eslintrc.cjs
- [x] package.json (dependências TS)
- [x] `store/index.ts` (RootState, AppDispatch)
- [x] `shared/hooks/index.ts` (useAppDispatch, useAppSelector)
- [x] `components/ProtectedRoute.tsx`
- [x] vite.config.js atualizado

### PR 2: Shared (Próximo)

- [ ] `shared/types/` - tipos utilitários
- [ ] `shared/services/http.ts` - HTTP client genérico
- [ ] `shared/store/uiSlice.ts` - UI state tipado
- [ ] `shared/hooks/useTheme.ts` - Theme hook tipado

### PR 3: Auth

- [ ] Converter DTOs → types em `auth/types/`
- [ ] `auth/services/` - serviços tipados
- [ ] `auth/store/authSlice.ts` - slice tipado
- [ ] `auth/hooks/useAuth.ts` - hook tipado
- [ ] `auth/components/` - componentes .tsx

### PR 4: Pokemon

- [ ] Converter DTOs → types em `pokemon/types/`
- [ ] `pokemon/services/pokemonApi.ts` - API tipada
- [ ] `pokemon/store/` - slices tipados
- [ ] `pokemon/hooks/` - hooks tipados
- [ ] `pokemon/components/` - componentes .tsx
- [ ] `pokemon/pages/` - páginas .tsx

### PR 5: i18n + Theme

- [ ] `i18n/types/` - tipos de tradução
- [ ] `i18n/hooks/useTranslation.ts` - hook tipado
- [ ] `theme/theme.ts` - augmentação MUI
- [ ] Inferência de chaves i18n

### PR 6: Strictness

- [ ] Ativar `noImplicitAny: true`
- [ ] Ativar `noUncheckedIndexedAccess: true`
- [ ] Remover `any` explícitos
- [ ] Remover `@ts-ignore` / `@ts-expect-error`

---

## Convenções

### Nomenclatura de Arquivos

| Tipo | Extensão | Exemplo |
|------|----------|---------|
| Componente | `.tsx` | `PokemonCard.tsx` |
| Hook | `.ts` | `usePokemon.ts` |
| Service | `.ts` | `pokemonApi.ts` |
| Store Slice | `.ts` | `pokemonSlice.ts` |
| Types | `.ts` | `pokemon.ts` |
| Config | `.ts` ou `.js` | `vite.config.js` |

### Imports

**✅ Correto:**
```typescript
import type { Pokemon } from "@features/pokemon/types";
import { getPokemon } from "@features/pokemon/services/pokemonApi";
```

**❌ Evitar:**
```typescript
import { Pokemon } from "@features/pokemon/types"; // sem 'type'
```

### Tipos de Componentes

**Apresentação:**
```typescript
import type { FC } from "preact/compat";
import type { PokemonCardProps } from "@features/pokemon/types/components/pokemonCard";

export const PokemonCard: FC<PokemonCardProps> = ({ pokemon, onToggleFavorite }) => {
  return (
    <article onClick={() => onToggleFavorite?.(pokemon.id)}>
      <img src={pokemon.sprites.front_default} alt={pokemon.name} />
      <h3>{pokemon.name}</h3>
    </article>
  );
};
```

**Container:**
```typescript
import type { FC } from "preact/compat";
import { useCallback } from "preact/hooks";
import { PokemonCard } from "../presentations/PokemonCard";
import { useAppDispatch } from "@shared/hooks";
import { toggleFavorite } from "../../store/favoritesSlice";

export const PokemonCardContainer: FC<{ pokemonId: number }> = ({ pokemonId }) => {
  const dispatch = useAppDispatch();
  const pokemon = useAppSelector(state =>
    state.pokemon.items.find(p => p.id === pokemonId)
  );

  const handleToggleFavorite = useCallback((id: number) => {
    dispatch(toggleFavorite(id));
  }, [dispatch]);

  if (!pokemon) return null;

  return <PokemonCard pokemon={pokemon} onToggleFavorite={handleToggleFavorite} />;
};
```

### Redux Tipado

**Slice:**
```typescript
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { PokemonState } from "../types/state/pokemonState";
import type { Pokemon } from "../types/domain/pokemon";
import { getPokemon } from "../services/pokemonApi";

const initialState: PokemonState = {
  items: [],
  filters: { type: "", search: "" },
  status: "idle",
  error: undefined,
};

export const fetchPokemon = createAsyncThunk<
  Pokemon, // Return type
  number,  // Argument type
  { rejectValue: string }
>("pokemon/fetchPokemon", async (id, { rejectWithValue }) => {
  try {
    const response = await getPokemon({ id });
    return response.data;
  } catch (error) {
    return rejectWithValue(error instanceof Error ? error.message : "Unknown error");
  }
});

export const pokemonSlice = createSlice({
  name: "pokemon",
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<{ type?: string; search?: string }>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPokemon.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchPokemon.fulfilled, (state, action: PayloadAction<Pokemon>) => {
        state.status = "idle";
        state.items.push(action.payload);
      })
      .addCase(fetchPokemon.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload;
      });
  },
});
```

### HTTP Client Genérico

```typescript
// shared/services/http.ts
export interface HttpClient {
  get<TRes>(url: string, params?: Record<string, unknown>): Promise<TRes>;
  post<TReq, TRes>(url: string, body: TReq): Promise<TRes>;
  put<TReq, TRes>(url: string, body: TReq): Promise<TRes>;
  del<TRes>(url: string): Promise<TRes>;
}
```

```typescript
// shared/services/axiosClient.ts
import axios from "axios";
import type { HttpClient } from "./http";

export const http: HttpClient = {
  async get<TRes>(url: string, params?: Record<string, unknown>): Promise<TRes> {
    const { data } = await axios.get<TRes>(url, { params });
    return data;
  },
  // ... outros métodos
};
```

---

## Scripts Disponíveis

### Desenvolvimento

```bash
npm run dev              # Inicia dev server
npm run build            # Build de produção
npm run preview          # Preview do build
npm run typecheck        # Verifica tipos sem emitir arquivos
```

### Qualidade

```bash
npm run lint             # Executa ESLint
npm run lint:fix         # Corrige problemas automáticos
npm run typecheck        # Verifica tipos TypeScript
```

### Testes

```bash
npm run test             # Executa todos os testes
npm run test:unit        # Testes unitários
npm run test:integration # Testes de integração
npm run test:e2e         # Testes E2E
npm run test:coverage    # Cobertura de testes
```

---

## Checklist por PR

Use este checklist para revisar cada PR de migração:

### ✅ Pré-requisitos

- [ ] Branch atualizada com `main`
- [ ] `npm install` executado
- [ ] Build funciona (`npm run build`)

### ✅ Código

- [ ] Nenhum `any` novo sem justificativa em comentário
- [ ] DTOs convertidos em types organizados por camada
- [ ] Componentes migrados para `.tsx` com `Props` dedicadas
- [ ] Services com generics (`get<TRes>`, `post<TReq, TRes>`)
- [ ] Redux slices com `PayloadAction<T>` e `createAsyncThunk<TRes, TArg>`
- [ ] Hooks tipados com retornos explícitos

### ✅ Qualidade

- [ ] `npm run typecheck` passa sem erros
- [ ] `npm run lint` passa sem erros
- [ ] Testes existentes ainda passam
- [ ] Novos testes adicionados (se aplicável)

### ✅ Documentação

- [ ] README atualizado (se necessário)
- [ ] Comentários JSDoc/TSDoc em funções públicas
- [ ] Types exportados no `index.ts` da feature

### ✅ Performance

- [ ] Imports usando `type` quando possível
- [ ] Sem importações circulares
- [ ] Tree-shaking preservado

---

## Troubleshooting

### Erro: "Cannot find module '@/*'"

**Problema:** Aliases não estão sendo resolvidos.

**Solução:**
1. Verificar `tsconfig.json` → `paths`
2. Verificar `vite.config.js` → `resolve.alias`
3. Reiniciar TypeScript server (VS Code: `Cmd+Shift+P` → "Restart TS Server")

### Erro: "JSX element implicitly has type 'any'"

**Problema:** TypeScript não reconhece componentes Preact.

**Solução:**
```typescript
// No topo do arquivo
import type { FunctionComponent } from "preact";
// ou
import type { FC } from "preact/compat";
```

### Erro: "Property 'class' does not exist"

**Problema:** Preact usa `class` ao invés de `className`.

**Solução:** Já configurado no `.eslintrc.cjs`:
```javascript
"react/no-unknown-property": ["error", { ignore: ["class"] }]
```

### Erro: "Type instantiation is excessively deep"

**Problema:** Tipos recursivos ou muito complexos.

**Solução:**
```typescript
// Simplificar tipos ou usar type assertions
const data = apiResponse as MyType;
```

### Erro: "Module has no default export"

**Problema:** Importação default em módulo com apenas named exports.

**Solução:**
```typescript
// ❌ Errado
import useAuth from "@features/auth/hooks/useAuth";

// ✅ Correto
import { useAuth } from "@features/auth/hooks/useAuth";
```

---

## Progressão de Strictness

### Fase 1: Base (Atual)

```json
{
  "strict": true,
  "noImplicitAny": false,
  "noUncheckedIndexedAccess": false
}
```

### Fase 2: Intermediária

```json
{
  "strict": true,
  "noImplicitAny": true,
  "noUncheckedIndexedAccess": false
}
```

### Fase 3: Avançada (Meta)

```json
{
  "strict": true,
  "noImplicitAny": true,
  "noUncheckedIndexedAccess": true,
  "exactOptionalPropertyTypes": true
}
```

---

## Recursos

### TypeScript
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)

### Redux + TypeScript
- [Redux Toolkit TypeScript](https://redux-toolkit.js.org/usage/usage-with-typescript)

### Preact + TypeScript
- [Preact TypeScript Guide](https://preactjs.com/guide/v10/typescript/)

### Testing
- [Vitest TypeScript](https://vitest.dev/guide/typescript.html)

---

## Contribuindo

1. Escolha uma tarefa da [Ordem de Migração](#ordem-de-migração)
2. Crie uma branch: `git checkout -b feature/ts-migration-<feature>`
3. Siga as [Convenções](#convenções)
4. Passe no [Checklist](#checklist-por-pr)
5. Abra um PR com descrição clara

---

**Última atualização:** 01/10/2025
**Mantenedores:** @israelsampaio
