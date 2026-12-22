import {  TYPE_COLORS, type PokemonTypeName } from "../../constants";
import { toTitleCase } from "../../helpers/formatters";
import type { PokemonType } from "../../types";

interface PokemonTypeBadgesProps{
    types: PokemonType[];
    direction?: "col" | "row";
}

export default function PokemonTypeBadges({ types, direction= "row"}: PokemonTypeBadgesProps) {
    const flexDir = direction !== "row" ? "flex-col" : ""; 
    return (
        <div className={`flex ${flexDir}  items-center justify-center gap-2`}>
            {types.map(({ type }) => {
                return (
                    <div key={type.name}
                        className={`flex items-center justify-center w-full min-w-12 max-w-14 py-1 rounded-sm
                            ${TYPE_COLORS[type.name as PokemonTypeName]}`}
                    >
                        <span className="text-2xs lg:text-xs text-white font-bold">
                            {toTitleCase(type.name)}</span>
                    </div>);
            })}
        </div>
    );
}