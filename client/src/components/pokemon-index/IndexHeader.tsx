import { formatStat } from "../../helpers/formatters";
import { STAT_COLUMNS } from "../../constants";

export default function IndexHeader() {

    return (
        <div className="flex w-full h-12 items-center justify-between gap-2 text-xs border-b border-gray-200 bg-gray-100 text-secondary">
            <div className="grid grid-cols-2 w-full h-full max-w-xs  gap-2 items-center justify-center">
                <div className="grid grid-cols-2 w-full h-full max-w-36 items-center gap-2">
                    <button className="flex items-center h-full hover:bg-gray-200 hover:cursor-pointer pl-2"
                    >
                        <span>#</span>
                    </button>
                    <button className="flex items-center h-full hover:bg-gray-200 hover:cursor-pointer pl-2">
                        <span>Name</span>
                    </button>
                </div>
  
            </div>

            <div className="grid grid-cols-7 w-full h-full gap-2">
                {STAT_COLUMNS.map((stat) =>
                    <button key={stat} className="flex items-center h-full hover:bg-gray-200 hover:cursor-pointer pl-0.5">
                        <span  className="min-w-0 break-all wrap-break-word text-2xs sm:text-xs">
                            {formatStat(stat)}</span>
                    </button>

                )}
            </div>

        </div>
    );
}