import { vi } from "vitest";
import { type ReactNode } from "react";

interface MockReduxStore {
  getState: () => {
    auth: {
      user: null;
      isAuthenticated: boolean;
      isLoading: boolean;
      error: null;
    };
    pokemon: {
      list: any[];
      selectedPokemon: null;
      isLoading: boolean;
      error: null;
    };
    ui: {
      theme: string;
      language: string;
    };
    favorites: {
      list: any[];
    };
    comparison: {
      pokemon: any[];
    };
  };
  dispatch: ReturnType<typeof vi.fn>;
  subscribe: () => () => void;
}

export const mockReduxStore: MockReduxStore = {
  getState: vi.fn(() => ({
    auth: {
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
    },
    pokemon: {
      list: [],
      selectedPokemon: null,
      isLoading: false,
      error: null,
    },
    ui: {
      theme: "light",
      language: "pt-BR",
    },
    favorites: {
      list: [],
    },
    comparison: {
      pokemon: [],
    },
  })),
  dispatch: vi.fn(),
  subscribe: vi.fn(() => vi.fn()), // unsubscribe function
};

interface MockProviderProps {
  children: ReactNode;
  store?: MockReduxStore;
}

export const MockProvider = ({ children, store = mockReduxStore }: MockProviderProps) => {
  return children as any;
};

export const mockUseDispatch = vi.fn(() => mockReduxStore.dispatch);
export const mockUseSelector = vi.fn((selector: (state: any) => any) => {
  const state = mockReduxStore.getState();
  return selector(state);
});

export const mockReactRedux = {
  Provider: MockProvider,
  useDispatch: mockUseDispatch,
  useSelector: mockUseSelector,
  connect: vi.fn(
    (mapStateToProps?: any, mapDispatchToProps?: any) => (Component: any) => Component,
  ),
};

vi.mock("react-redux", () => mockReactRedux);

vi.mock("../../features/shared/hooks/index", () => ({
  useAppDispatch: mockUseDispatch,
  useAppSelector: mockUseSelector,
}));
