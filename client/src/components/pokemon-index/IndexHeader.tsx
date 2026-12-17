import { STAT_COLUMNS } from "../../constants";
import type { SortConfig, SortKey } from "../../types";
import HeaderButtons from "./HeaderButtons";

interface IndexHeaderProps {
    sort: SortConfig;
    onSort: (key: SortKey) => void;
}
export default function IndexHeader({ sort, onSort }: IndexHeaderProps) {
    return (
        <div className="flex w-full h-12 items-center justify-between gap-2 text-xs border-b border-gray-200 bg-gray-100 text-secondary">
            <div className="grid grid-cols-2 w-full h-full max-w-xs  gap-2 items-center justify-center">
                <div className="grid grid-cols-2 w-full h-full max-w-36 items-center gap-2">
                    <HeaderButtons text="id" isActive={sort.key === "id"} isAscending={sort.isAscending} onButtonClick={onSort} />
                    <HeaderButtons text="name" isActive={sort.key === "name"} isAscending={sort.isAscending} onButtonClick={onSort} />
                </div>

            </div>

            <div className="grid grid-cols-7 w-full h-full gap-2">
                {STAT_COLUMNS.map((stat) =>
                    <HeaderButtons key={stat} text={stat} isActive={sort.key === stat} isAscending={sort.isAscending} onButtonClick={onSort} />
                )}
            </div>

        </div>
    );
}