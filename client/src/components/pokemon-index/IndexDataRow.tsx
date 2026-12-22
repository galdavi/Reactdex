import { Link } from "react-router-dom";
import { formatPokemonID, toTitleCase } from "../../helpers/formatters";
import type { PokemonIndexData } from "../../types";
import ImageWithLoader from "../ui/ImageWithLoader";
import PokemonTypeBadges from "../ui/PokemonTypeBadges";
import { STAT_COLUMNS } from "../../constants";

interface IndexDataRowProps {
    pokemon: PokemonIndexData;
}

export default function IndexDataRow({ pokemon }: IndexDataRowProps) {

    return (
        <div className="flex w-full h-auto items-center py-2 text-xs text-secondary">
            <div className="grid grid-cols-2 w-full max-w-xs  gap-2 items-center justify-center">
                <div className="grid grid-cols-2 w-full max-w-36 items-center gap-2 pl-2">
                    <Link
                        to={`/pokemon-details/${pokemon.id}`}
                    >#{formatPokemonID(pokemon.id)}</Link>
                    <Link to={`/pokemon-details/${pokemon.id}`}
                    >{toTitleCase(pokemon.name)}</Link>
                </div>
                <div className="flex flex-col sm:flex-row min-w-28 max-w-48 gap-2 items-center">

                    <Link to={`/pokemon-details/${pokemon.id}`}>
                        <ImageWithLoader
                            imageSrc={pokemon.sprite}
                            alt={`${toTitleCase(pokemon.name)}`}
                            width="w-12"
                            height="h-12"
                        />
                    </Link>

                    <PokemonTypeBadges types={pokemon.types} direction="col" />
                </div>
            </div>

            <div className="grid grid-cols-7 w-full h-full gap-2">
                {STAT_COLUMNS.map((stat) =>
                (
                    <span key={`${pokemon.name}-${stat}`}
                        className="pl-2">{pokemon.stats[stat]}</span>
                ))}
            </div>

        </div>
    );
}