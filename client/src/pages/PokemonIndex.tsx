import IndexDataRow from "../components/pokemon-index/IndexDataRow";
import IndexHeader from "../components/pokemon-index/IndexHeader";
import PageLoader from "../components/ui/PageLoader";
import { NATIONAL_POKEDEX_API_URL } from "../constants";
import usePokedexData from "../hooks/usePokedexData";
import type { PokedexData, PokemonIndexData } from "../types";
import FetchErrorPage from "./FetchErrorPage";


function getPokemonIndexData(pokedex: PokedexData[]): PokemonIndexData[] {
    const indexData : PokemonIndexData[] = pokedex.map((entry) => {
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


export default function PokemonIndex() {
    const { pokedex, isPokedexLoading, pokedexError } = usePokedexData(NATIONAL_POKEDEX_API_URL);

    const indexData = getPokemonIndexData(pokedex);


    if (isPokedexLoading) {
        return (
            <PageLoader />
        );
    }
    if (pokedexError) {
        return (
            <FetchErrorPage />
        );
    }
    return (
        <div className="flex flex-wrap items-center w-full h-auto max-w-3xl py-4 px-4
            bg-white border border-gray-200 shadow-md divide-y divide-gray-500">
            <IndexHeader />
            {indexData.map((pokemon) =>
                <IndexDataRow key={pokemon.name} pokemon={pokemon} />
            )}
        </div>
    );
}