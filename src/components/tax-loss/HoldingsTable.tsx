import type { Holding } from "../../types/tax";

type FilterType = "all" | "profit" | "loss" | "selected";
type SortKey =
  | "coin"
  | "currentPrice"
  | "averageBuyPrice"
  | "stcg"
  | "ltcg"
  | "holding";
type SortDirection = "asc" | "desc";

interface HoldingsTableProps {
  loading: boolean;
  holdings: Holding[];
  selectedIds: string[];
  search: string;
  filterType: FilterType;
  sortKey: SortKey;
  sortDirection: SortDirection;
  hasMoreHoldings?: boolean;
  showAllHoldings?: boolean;
  onToggle: (id: string) => void;
  onSearchChange: (value: string) => void;
  onFilterChange: (value: FilterType) => void;
  onSort: (key: SortKey) => void;
  onToggleShowAll?: () => void;
}

const formatCurrency = (value: number) =>
  `$ ${value.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;

const formatUnits = (value: number) =>
  value.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 4,
  });

const getTotalCurrentValue = (item: Holding) =>
  item.currentPrice * item.totalHolding;

const getAmountToSell = (item: Holding, checked: boolean) => {
  if (!checked) return "-";
  return `${formatUnits(item.totalHolding)} ${item.coin}`;
};

const FilterPill = ({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`rounded-full px-3 py-1.5 text-[11px] font-medium transition ${
      active
        ? "bg-[#5B7CFF] text-white"
        : "border border-[#33415F] bg-transparent text-[#9EABC4] hover:bg-white/[0.04]"
    }`}
  >
    {label}
  </button>
);

const SortHeader = ({
  label,
  sortKeyValue,
  activeSortKey,
  sortDirection,
  onSort,
}: {
  label: string;
  sortKeyValue: SortKey;
  activeSortKey: SortKey;
  sortDirection: SortDirection;
  onSort: (key: SortKey) => void;
}) => {
  const isActive = activeSortKey === sortKeyValue;

  return (
    <th className="px-3 py-3 text-left font-medium">
      <button
        type="button"
        onClick={() => onSort(sortKeyValue)}
        className={`inline-flex items-center gap-1 transition ${
          isActive ? "text-white" : "text-[#7F8AA3] hover:text-[#B8C2D8]"
        }`}
      >
        <span>{label}</span>
        <span className="text-[10px]">
          {isActive ? (sortDirection === "asc" ? "▲" : "▼") : "↕"}
        </span>
      </button>
    </th>
  );
};

const EmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-14 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/[0.04] text-xl text-[#91A0BD]">
        ⌕
      </div>
      <h4 className="mt-4 text-lg font-semibold text-white">No holdings found</h4>
      <p className="mt-2 max-w-md text-sm leading-6 text-[#91A0BD]">
        Try changing your search, switching the filter, or clearing the selected-only
        view.
      </p>
    </div>
  );
};

export const HoldingsTable = ({
  loading,
  holdings,
  selectedIds,
  search,
  filterType,
  sortKey,
  sortDirection,
  hasMoreHoldings = false,
  showAllHoldings = false,
  onToggle,
  onSearchChange,
  onFilterChange,
  onSort,
  onToggleShowAll,
}: HoldingsTableProps) => {
  return (
    <section className="overflow-hidden rounded-[20px] border border-[#222B45] bg-[#11172A]">
      <div className="border-b border-white/10 px-4 py-4 md:px-5 md:py-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[14px] font-semibold text-white">Holdings</h3>
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-[240px]">
              <input
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by asset or coin name"
                className="w-full rounded-[10px] border border-[#2B3652] bg-[#0E1424] px-3 py-2 text-[11px] text-white outline-none placeholder:text-[#71809E] focus:border-[#5B7CFF]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="rounded-full bg-white/[0.04] px-2.5 py-1 text-[10px] text-[#AAB4C8]">
                {selectedIds.length} selected
              </div>

              <FilterPill
                label="All"
                active={filterType === "all"}
                onClick={() => onFilterChange("all")}
              />
              <FilterPill
                label="Profits"
                active={filterType === "profit"}
                onClick={() => onFilterChange("profit")}
              />
              <FilterPill
                label="Losses"
                active={filterType === "loss"}
                onClick={() => onFilterChange("loss")}
              />
              <FilterPill
                label="Selected"
                active={filterType === "selected"}
                onClick={() => onFilterChange("selected")}
              />
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="p-5 text-sm text-[#8B95A7]">Loading holdings...</div>
      ) : holdings.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <div className="overflow-x-auto custom-scrollbar">
            <div className="min-w-[860px]">
              <div className="max-h-[310px] overflow-y-auto custom-scrollbar">
                <table className="w-full table-fixed">
                  <thead className="sticky top-0 z-10 bg-[#0D1322] text-[10px] uppercase tracking-[0.08em] text-[#7F8AA3]">
                    <tr>
                      <th className="w-[34px] px-3 py-3 text-left"></th>
                      <SortHeader
                        label="Asset"
                        sortKeyValue="coin"
                        activeSortKey={sortKey}
                        sortDirection={sortDirection}
                        onSort={onSort}
                      />
                      <SortHeader
                        label="Holdings"
                        sortKeyValue="holding"
                        activeSortKey={sortKey}
                        sortDirection={sortDirection}
                        onSort={onSort}
                      />
                      <th className="px-3 py-3 text-left font-medium text-[#7F8AA3]">
                        Total Current Value
                      </th>
                      <SortHeader
                        label="Short-term"
                        sortKeyValue="stcg"
                        activeSortKey={sortKey}
                        sortDirection={sortDirection}
                        onSort={onSort}
                      />
                      <SortHeader
                        label="Long-term"
                        sortKeyValue="ltcg"
                        activeSortKey={sortKey}
                        sortDirection={sortDirection}
                        onSort={onSort}
                      />
                      <th className="px-3 py-3 text-left font-medium text-[#7F8AA3]">
                        Amount to Sell
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {holdings.map((item, index) => {
                      const rowId = `${item.coin}-${item.coinName}-${index}`;
                      const checked = selectedIds.includes(rowId);
                      const totalCurrentValue = getTotalCurrentValue(item);

                      return (
                        <tr
                          key={rowId}
                          className={`border-t border-[#1A2238] text-[12px] ${
                            checked ? "bg-[#16203A]" : "bg-transparent"
                          }`}
                        >
                          <td className="px-3 py-3 align-top">
                            <label className="mt-[2px] inline-flex cursor-pointer items-center justify-center">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => onToggle(rowId)}
                                className="peer sr-only"
                              />
                              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border border-[#3B4762] bg-transparent transition-all peer-checked:border-[#4D7CFF] peer-checked:bg-[#4D7CFF]">
                                {checked && (
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="white"
                                    strokeWidth="3"
                                    className="h-2.5 w-2.5"
                                  >
                                    <path
                                      d="M5 12.5L9.5 17L19 7.5"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                )}
                              </span>
                            </label>
                          </td>

                          <td className="px-3 py-3">
                            <div className="flex items-center gap-2.5">
                              <img
                                src={item.logo}
                                alt={item.coin}
                                className="h-6 w-6 rounded-full object-cover"
                              />
                              <div className="leading-tight">
                                <p className="text-[11px] font-medium text-white">
                                  {item.coinName}
                                </p>
                                <p className="mt-0.5 text-[9px] text-[#7F8AA3]">
                                  {item.coin}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="px-3 py-3 leading-tight">
                            <p className="text-[11px] text-white">
                              {formatUnits(item.totalHolding)} {item.coin}
                            </p>
                            <p className="mt-0.5 text-[9px] text-[#7F8AA3]">
                              {formatUnits(item.totalHolding)} {item.coin}
                            </p>
                          </td>

                          <td className="px-3 py-3 leading-tight">
                            <p className="text-[11px] text-white">
                              {formatCurrency(totalCurrentValue)}
                            </p>
                            <p className="mt-0.5 text-[9px] text-[#7F8AA3]">
                              {formatCurrency(item.currentPrice)}
                            </p>
                          </td>

                          <td className="px-3 py-3 leading-tight">
                            <p
                              className={`text-[11px] font-medium ${
                                item.stcg.gain >= 0 ? "text-[#39D98A]" : "text-[#FF6B6B]"
                              }`}
                            >
                              {formatCurrency(item.stcg.gain)}
                            </p>
                            <p className="mt-0.5 text-[9px] text-[#7F8AA3]">
                              {formatUnits(item.stcg.balance)} {item.coin}
                            </p>
                          </td>

                          <td className="px-3 py-3 leading-tight">
                            <p
                              className={`text-[11px] font-medium ${
                                item.ltcg.gain >= 0 ? "text-[#39D98A]" : "text-[#FF6B6B]"
                              }`}
                            >
                              {formatCurrency(item.ltcg.gain)}
                            </p>
                            <p className="mt-0.5 text-[9px] text-[#7F8AA3]">
                              {formatUnits(item.ltcg.balance)} {item.coin}
                            </p>
                          </td>

                          <td className="px-3 py-3 leading-tight">
                            <p className="text-[11px] text-white">
                              {getAmountToSell(item, checked)}
                            </p>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {(hasMoreHoldings || showAllHoldings) && onToggleShowAll && (
            <div className="border-t border-[#1A2238] px-3 py-2">
              <button
                type="button"
                onClick={onToggleShowAll}
                className="text-[10px] font-medium text-[#4D7CFF] hover:text-[#7C9BFF]"
              >
                {showAllHoldings ? "View less" : "View all"}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};