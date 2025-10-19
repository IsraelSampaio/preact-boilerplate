import { useDispatch, useSelector } from "react-redux";
import type { TypedUseSelectorHook } from "react-redux";
import type { RootState, AppDispatch } from "@store/index";

// Hook tipado para dispatch
export const useAppDispatch: () => AppDispatch = useDispatch;

// Hook tipado para seletores
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Re-exportar outros hooks compartilhados
export { useTheme } from "./useTheme.js";
