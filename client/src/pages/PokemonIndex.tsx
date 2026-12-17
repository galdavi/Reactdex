import { useMemo, useState } from "react";
import IndexDataRow from "../components/pokemon-index/IndexDataRow";
import IndexHeader from "../components/pokemon-index/IndexHeader";
import PageLoader from "../components/ui/PageLoader";
import { NATIONAL_POKEDEX_API_URL } from "../constants";
import usePokedexData from "../hooks/usePokedexData";
import type { PokedexData, PokemonIndexData, SortConfig, SortKey } from "../types";
import FetchErrorPage from "./FetchErrorPage";

function getPokemonIndexData(pokedex: PokedexData[]): PokemonIndexData[] {

    const indexData: PokemonIndexData[] = pokedex.map((entry) => {
        const totalStats = entry.pokemon?.stats.reduce((acc, stat) => acc + stat.base_stat, 0) ?? 0;
        const pokemonStats: Record<string, number> = {
            total: totalStats
        };
        entry.pokemon?.stats.forEach((curr) => {
            pokemonStats[curr.stat.name] = curr.base_stat;

        })
        return {
            id: entry.id,
            name: entry.pokemon?.name ?? "",
            sprite: entry.pokemon?.sprites.other.home.front_default ?? "",
            types: entry.pokemon?.types ?? [],
            stats: pokemonStats as PokemonIndexData["stats"],
        };
    });
    return indexData;
}


function sortPokemonIndexData(data: PokemonIndexData[], { key, isAscending }: SortConfig) {
    const direction = isAscending ? 1 : -1;
    return [...data].sort((a, b) => {
        const result =
            key === "name" ? a.name.localeCompare(b.name)
                : key === "id" ? a.id - b.id
                    : a.stats[key] - b.stats[key];
        return result * direction || a.id - b.id; // tie-break by id so order is stable
    });
}
export default function PokemonIndex() {
    const { pokedex, isPokedexLoading, pokedexError } = usePokedexData(NATIONAL_POKEDEX_API_URL);
    const indexData = useMemo(() => getPokemonIndexData(pokedex), [pokedex]);
    const [sort, setSort] = useState<SortConfig>({ key: "id", isAscending: true });
    const sortedData = useMemo(() => sortPokemonIndexData(indexData, sort), [indexData, sort]);

    function handleSort(key: SortKey) {
        setSort((prev) =>
            prev.key === key
                ? { key, isAscending: !prev.isAscending }
                : { key, isAscending: key === "id" || key === "name" } // stats default to highest-first
        );
    }
    if (pokedexError) {
        return (
            <FetchErrorPage />
        );
    }
    if (isPokedexLoading) {
        return (
            <PageLoader />
        );
    }

    return (
        <div className="flex flex-wrap items-center w-full h-auto max-w-3xl py-4 px-4
            bg-white border border-gray-200 shadow-md divide-y divide-gray-500">
            <IndexHeader sort={sort} onSort={handleSort} />
            {sortedData.map((pokemon) =>
                <IndexDataRow key={pokemon.id} pokemon={pokemon} />
            )}
        </div>
    );
}