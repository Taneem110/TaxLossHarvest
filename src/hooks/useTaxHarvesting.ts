import { useEffect, useMemo, useState } from "react";
import type { CapitalGainsResponse, Holding } from "../types/tax";
import { getCapitalGains, getHoldings } from "../services/mockApi";
import {
  getBaseHarvestValues,
  getPostHarvestValues,
} from "../utils/calculations";

type SortKey =
  | "coin"
  | "currentPrice"
  | "averageBuyPrice"
  | "stcg"
  | "ltcg"
  | "holding";

type SortDirection = "asc" | "desc";
type FilterType = "all" | "profit" | "loss" | "selected";

type IndexedHolding = Holding & {
  rowId: string;
};

const createIndexedHoldings = (items: Holding[]): IndexedHolding[] => {
  return items.map((item, index) => ({
    ...item,
    rowId: `${item.coin}-${item.coinName}-${index}`,
  }));
};

export const useTaxHarvesting = () => {
  const [loading, setLoading] = useState(true);
  const [holdings, setHoldings] = useState<IndexedHolding[]>([]);
  const [capitalGains, setCapitalGains] = useState<CapitalGainsResponse | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<FilterType>("all");
  const [sortKey, setSortKey] = useState<SortKey>("coin");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [showAllHoldings, setShowAllHoldings] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [holdingsResponse, capitalGainsResponse] = await Promise.all([
          getHoldings(),
          getCapitalGains(),
        ]);

        setHoldings(createIndexedHoldings(holdingsResponse));
        setCapitalGains(capitalGainsResponse);
      } catch (error) {
        console.error("Failed to load mock data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const preHarvestData = useMemo(() => {
    if (!capitalGains) return null;
    return getBaseHarvestValues(capitalGains);
  }, [capitalGains]);

  const filteredAndSortedHoldings = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    const filtered = holdings.filter((item) => {
      const matchesSearch =
        item.coin.toLowerCase().includes(normalizedSearch) ||
        item.coinName.toLowerCase().includes(normalizedSearch);

      if (!matchesSearch) return false;

      if (filterType === "selected") return selectedIds.includes(item.rowId);
      if (filterType === "profit") return item.stcg.gain > 0 || item.ltcg.gain > 0;
      if (filterType === "loss") return item.stcg.gain < 0 || item.ltcg.gain < 0;

      return true;
    });

    const sorted = [...filtered].sort((a, b) => {
      const getValue = (item: IndexedHolding) => {
        switch (sortKey) {
          case "coin":
            return item.coin.toLowerCase();
          case "currentPrice":
            return item.currentPrice;
          case "averageBuyPrice":
            return item.averageBuyPrice;
          case "stcg":
            return item.stcg.gain;
          case "ltcg":
            return item.ltcg.gain;
          case "holding":
            return item.totalHolding;
          default:
            return item.coin.toLowerCase();
        }
      };

      const aValue = getValue(a);
      const bValue = getValue(b);

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortDirection === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      return sortDirection === "asc"
        ? Number(aValue) - Number(bValue)
        : Number(bValue) - Number(aValue);
    });

    return sorted;
  }, [holdings, search, filterType, selectedIds, sortKey, sortDirection]);

  const visibleHoldings = useMemo(() => {
    return showAllHoldings
      ? filteredAndSortedHoldings
      : filteredAndSortedHoldings.slice(0, 4);
  }, [filteredAndSortedHoldings, showAllHoldings]);

  const hasMoreHoldings = filteredAndSortedHoldings.length > 4;

  const selectedHoldings = useMemo(() => {
    return holdings.filter((item) => selectedIds.includes(item.rowId));
  }, [holdings, selectedIds]);

  const postHarvestData = useMemo(() => {
    if (!capitalGains) return null;

    const selectedBaseHoldings: Holding[] = selectedHoldings.map(({ rowId, ...rest }) => rest);

   return getPostHarvestValues(capitalGains, selectedBaseHoldings);
  }, [capitalGains, selectedHoldings, selectedIds]);

  const totalSavings = useMemo(() => {
    if (!preHarvestData || !postHarvestData) return 0;

    const difference =
      preHarvestData.realisedGains - postHarvestData.realisedGains;

    return difference > 0 ? difference : 0;
  }, [preHarvestData, postHarvestData]);

  const selectionSummary = useMemo(() => {
    const totalSelected = selectedHoldings.length;

    const totalSTLoss = selectedHoldings.reduce((sum, item) => {
      return item.stcg.gain < 0 ? sum + Math.abs(item.stcg.gain) : sum;
    }, 0);

    const totalLTLoss = selectedHoldings.reduce((sum, item) => {
      return item.ltcg.gain < 0 ? sum + Math.abs(item.ltcg.gain) : sum;
    }, 0);

    return {
      totalSelected,
      totalSTLoss,
      totalLTLoss,
      combinedLoss: totalSTLoss + totalLTLoss,
    };
  }, [selectedHoldings]);

  const toggleSelection = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const clearSelection = () => setSelectedIds([]);

  const updateSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
      return;
    }

    setSortKey(key);
    setSortDirection("asc");
  };

  const toggleShowAllHoldings = () => {
    setShowAllHoldings((prev) => !prev);
  };

  return {
    loading,
    holdings,
    filteredAndSortedHoldings,
    visibleHoldings,
    hasMoreHoldings,
    showAllHoldings,
    selectedIds,
    search,
    filterType,
    sortKey,
    sortDirection,
    preHarvestData,
    postHarvestData,
    totalSavings,
    selectionSummary,
    toggleSelection,
    clearSelection,
    setSearch,
    setFilterType,
    updateSort,
    toggleShowAllHoldings,
  };
};