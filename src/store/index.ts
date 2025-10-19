import { configureStore } from "@reduxjs/toolkit";

// Importações das features
import { authSlice } from "../features/auth/store/authSlice.js";
import { pokemonSlice } from "../features/pokemon/store/pokemonSlice.js";
import { favoritesSlice } from "../features/pokemon/store/favoritesSlice.js";
import { comparisonSlice } from "../features/pokemon/store/comparisonSlice.js";

// Importações compartilhadas
import { uiSlice } from "../features/shared/store/uiSlice.js";

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    pokemon: pokemonSlice.reducer,
    ui: uiSlice.reducer,
    favorites: favoritesSlice.reducer,
    comparison: comparisonSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
      },
    }),
});

// Exportar tipos para uso em hooks tipados
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
