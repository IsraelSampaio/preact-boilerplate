import { useCallback } from "preact/hooks";
import { useAppDispatch, useAppSelector } from "@features/shared/hooks";
import {
  addToComparison,
  removeFromComparison,
  clearComparison,
  selectComparisonList,
  selectComparisonCount,
  selectIsComparing,
  selectComparisonError,
  syncComparisonFromStorage,
} from "../store/comparisonSlice";
import type { Pokemon } from "../types";
import type { ID } from "@features/shared/types";

export const useComparison = () => {
  const dispatch = useAppDispatch();
  const comparison = useAppSelector(selectComparisonList);
  const count = useAppSelector(selectComparisonCount);
  const loading = useAppSelector(selectIsComparing);
  const error = useAppSelector(selectComparisonError);

  const addPokemon = useCallback(
    (pokemon: Pokemon) => {
      dispatch(addToComparison({ pokemon }));
    },
    [dispatch]
  );

  const removePokemon = useCallback(
    (pokemonId: ID) => {
      dispatch(removeFromComparison({ id: pokemonId }));
    },
    [dispatch]
  );

  const clear = useCallback(() => {
    dispatch(clearComparison());
  }, [dispatch]);

  const syncFromStorage = useCallback(() => {
    dispatch(syncComparisonFromStorage());
  }, [dispatch]);

  const isInComparison = useCallback(
    (pokemonId: ID) => {
      return comparison.some((item) => item.id === pokemonId);
    },
    [comparison]
  );

  const canAddMore = useCallback(() => {
    return count < 6;
  }, [count]);

  const getComparisonSummary = useCallback(() => {
    const typeCounts: Record<string, number> = {};
    const totalStats = { hp: 0, attack: 0, defense: 0, speed: 0 };

    comparison.forEach((item) => {
      // Count types
      item.types.forEach((type) => {
        typeCounts[type] = (typeCounts[type] || 0) + 1;
      });

      // Sum stats
      if (item.stats) {
        totalStats.hp += item.stats.hp || 0;
        totalStats.attack += item.stats.attack || 0;
        totalStats.defense += item.stats.defense || 0;
        totalStats.speed += item.stats.speed || 0;
      }
    });

    const avgStats = {
      hp: Math.round(totalStats.hp / count),
      attack: Math.round(totalStats.attack / count),
      defense: Math.round(totalStats.defense / count),
      speed: Math.round(totalStats.speed / count),
    };

    return {
      count,
      typeCounts,
      avgStats,
      totalStats,
    };
  }, [comparison, count]);

  return {
    comparison,
    count,
    loading,
    error,
    addPokemon,
    removePokemon,
    clear,
    syncFromStorage,
    isInComparison,
    canAddMore,
    getComparisonSummary,
  };
};
