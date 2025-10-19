import { Grid, Box, Alert, Typography, Pagination } from "@mui/material";
import { PokemonCard } from "./PokemonCard";
import { useState } from "preact/hooks";
import { useTranslation } from "@features/i18n/hooks/useTranslation";
import type { PokemonListComponent } from "../types";

export const PokemonList: PokemonListComponent = ({ pokemonList, isLoading, error }) => {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const handlePageChange = (_event: any, page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (error) {
    return (
      <Alert severity="error" className="alert alert--error">
        {error}
      </Alert>
    );
  }

  if (isLoading && pokemonList.length === 0) {
    return (
      <div className="pokemon-list__loading">
        <div className="spinner spinner--large"></div>
      </div>
    );
  }

  if (pokemonList.length === 0 && !isLoading) {
    return (
      <div className="pokemon-list__empty">
        <Typography variant="h6">{t("list.notFound")}</Typography>
        <Typography variant="body2">{t("list.notFoundDescription")}</Typography>
      </div>
    );
  }

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedPokemon = pokemonList.slice(startIndex, endIndex);
  const totalPages = Math.ceil(pokemonList.length / itemsPerPage);

  return (
    <div className="pokemon-list">
      <Box className="flex-between mb-3">
        <Typography variant="h6" style={{ marginBottom: 24 }}>
          {t("list.found", { count: pokemonList.length })}
        </Typography>

        {isLoading && (
          <Box className="flex-center gap-2">
            <div className="spinner"></div>
            <Typography variant="body2">{t("list.loading")}</Typography>
          </Box>
        )}
      </Box>

      <Grid container spacing={3}>
        {paginatedPokemon.map((pokemon) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={pokemon.name}>
            <PokemonCard pokemon={pokemon} />
          </Grid>
        ))}
      </Grid>

      {totalPages > 1 && (
        <div className="pagination">
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={handlePageChange}
            color="primary"
            size="large"
          />
        </div>
      )}
    </div>
  );
};
