import { ArrowDownNarrowWide, ArrowDownWideNarrow } from "lucide-react";
import { formatStat } from "../../helpers/formatters";
import type { SortKey } from "../../types";

interface HeaderButtonProps {
    text: SortKey;
    isActive: boolean;
    isAscending: boolean;
    onButtonClick: (key: SortKey) => void;

}
export default function HeaderButtons({ text, isActive, isAscending, onButtonClick }: HeaderButtonProps) {
    return (
        <button className="flex flex-col sm:flex-row items-center h-full hover:bg-gray-200 hover:cursor-pointer pl-2 gap-1"
            onClick={() => onButtonClick(text)}>
            <span className="min-w-0 break-all wrap-break-word text-2xs sm:text-xs">
                {text === "id" ? "#" : formatStat(text)}
            </span>
            {isActive &&
                (isAscending ?
                    <ArrowDownNarrowWide className="size-[1em]" /> :
                    <ArrowDownWideNarrow className="size-[1em]" />)
            }
        </button>);
}
