import { useCallback, useEffect } from "preact/hooks";
import {
  useAppDispatch,
  useAppSelector,
} from "../../shared/hooks/index";
import {
  setPokemonList,
  setSelectedPokemon,
  setFilters,
  setLoading,
  setError,
  setPagination,
  addToCache,
  addToSearchHistory,
} from "../store/pokemonSlice";
import { pokemonApi } from "../services/pokemonApi";
import type {
  PokemonFilters,
  PokemonId,
  PaginationParams,
  SearchHistoryItem
} from "../types";

export const usePokemon = () => {
  const dispatch = useAppDispatch();
  const pokemonState = useAppSelector((state) => state.pokemon);

  /**
   * Busca lista de Pokemon
   */
  const fetchPokemonList = useCallback(
    async (params: PaginationParams = {}) => {
      dispatch(setLoading({ loading: "loading" }));
      dispatch(setError({ error: "", code: "UNKNOWN_ERROR" }));

      try {
        const response = await pokemonApi.getPokemonList({
          page: params.page || 1,
          limit: params.limit || 20,
          offset: params.offset,
        });

        if (response && response.results) {
          dispatch(setPokemonList({ list: response.results }));
          dispatch(
            setPagination({
              pagination: {
                currentPage: params.page || 1,
                totalPages: Math.ceil(response.count / (params.limit || 20)),
                hasNext: !!response.next,
                hasPrevious: !!response.previous,
                itemsPerPage: params.limit || 20,
                totalItems: response.count,
              },
            }),
          );
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Erro ao buscar lista de Pokemon";
        dispatch(setError({ error: errorMessage, code: "NETWORK_ERROR" }));
      } finally {
        dispatch(setLoading({ loading: "idle" }));
      }
    },
    [dispatch],
  );

  /**
   * Busca Pokemon por ID
   */
  const fetchPokemonById = useCallback(
    async (id: PokemonId) => {
      dispatch(setLoading({ loading: "loading" }));
      dispatch(setError({ error: "", code: "UNKNOWN_ERROR" }));

      try {
        const pokemon = await pokemonApi.getPokemonById(id);
        dispatch(setSelectedPokemon({ pokemon }));
        dispatch(addToCache({ pokemon }));
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Erro ao buscar Pokemon";
        dispatch(setError({ error: errorMessage, code: "POKEMON_NOT_FOUND" }));
      } finally {
        dispatch(setLoading({ loading: "idle" }));
      }
    },
    [dispatch],
  );

  /**
   * Busca Pokemon por nome
   */
  const fetchPokemonByName = useCallback(
    async (name: string) => {
      dispatch(setLoading({ loading: "loading" }));
      dispatch(setError({ error: "", code: "UNKNOWN_ERROR" }));

      try {
        const pokemon = await pokemonApi.getPokemonByName(name);
        dispatch(setSelectedPokemon({ pokemon }));
        dispatch(addToCache({ pokemon }));

        // Adiciona ao histórico de busca
        const searchItem: SearchHistoryItem = {
          query: name,
          timestamp: new Date().toISOString(),
          resultsCount: 1,
        };
        dispatch(addToSearchHistory({ item: searchItem }));
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Erro ao buscar Pokemon";
        dispatch(setError({ error: errorMessage, code: "POKEMON_NOT_FOUND" }));
      } finally {
        dispatch(setLoading({ loading: "idle" }));
      }
    },
    [dispatch],
  );

  /**
   * Atualiza filtros
   */
  const updateFilters = useCallback(
    (newFilters: Partial<PokemonFilters>) => {
      dispatch(setFilters({ filters: newFilters }));
    },
    [dispatch],
  );

  /**
   * Busca Pokemon com filtros
   */
  const searchPokemon = useCallback(
    async (filters: PokemonFilters, params: PaginationParams = {}) => {
      dispatch(setLoading({ loading: "loading" }));
      dispatch(setError({ error: "", code: "UNKNOWN_ERROR" }));

      try {
        const response = await pokemonApi.searchPokemon({
          search: filters.search,
          type: filters.type as any,
          sortBy: filters.sortBy as "id" | "name" | "height" | "weight" | undefined,
          sortOrder: filters.sortOrder,
          page: params.page || 1,
          limit: params.limit || 20,
          offset: params.offset,
        });

        if (response && response.results) {
          dispatch(setPokemonList({ list: response.results }));
          dispatch(
            setPagination({
              pagination: {
                currentPage: params.page || 1,
                totalPages: Math.ceil(response.count / (params.limit || 20)),
                hasNext: !!response.next,
                hasPrevious: !!response.previous,
                itemsPerPage: params.limit || 20,
                totalItems: response.count,
              },
            }),
          );
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Erro ao buscar Pokemon";
        dispatch(setError({ error: errorMessage, code: "NETWORK_ERROR" }));
      } finally {
        dispatch(setLoading({ loading: "idle" }));
      }
    },
    [dispatch],
  );

  /**
   * Carrega lista inicial de Pokemon
   */
  useEffect(() => {
    if (pokemonState.list.length === 0 && pokemonState.loading === "idle") {
      fetchPokemonList({ page: 1, limit: 20 });
    }
  }, [fetchPokemonList, pokemonState.list.length, pokemonState.loading]);

  return {
    // Estado
    list: pokemonState.list,
    selected: pokemonState.selected,
    filters: pokemonState.filters,
    isLoading: pokemonState.loading === "loading",
    error: pokemonState.error,
    errorCode: pokemonState.errorCode,
    pagination: pokemonState.pagination,
    searchHistory: pokemonState.searchHistory,
    cache: pokemonState.cache,

    // Ações
    fetchPokemonList,
    fetchPokemonById,
    fetchPokemonByName,
    updateFilters,
    searchPokemon,
  };
};
