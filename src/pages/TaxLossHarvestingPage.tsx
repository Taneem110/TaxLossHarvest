import { PageHeader } from "../components/common/PageHeader";
import { CapitalGainsCard } from "../components/tax-loss/CapitalGainsCard";
import { HoldingsTable } from "../components/tax-loss/HoldingsTable";
import { useTaxHarvesting } from "../hooks/useTaxHarvesting";

const formatCurrency = (value: number) =>
  `₹${value.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export const TaxLossHarvestingPage = () => {
  const {
    loading,
    visibleHoldings,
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
    setSearch,
    setFilterType,
    updateSort,
    hasMoreHoldings,
    showAllHoldings,
    toggleShowAllHoldings,
  } = useTaxHarvesting();

  return (
    <main className="min-h-screen bg-[#0B1020] text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-6 md:px-6 lg:px-8">
        <PageHeader />

        <section className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-[1fr_1fr]">
          <CapitalGainsCard
            title="Pre Harvesting"
            variant="dark"
            data={preHarvestData}
          />
          <CapitalGainsCard
            title="After Harvesting"
            variant="blue"
            data={postHarvestData}
            savings={totalSavings}
          />
        </section>

        {selectionSummary.totalSelected > 0 && (
          <section className="mt-4 rounded-[28px] border border-[#283250] bg-[#151B2D] px-5 py-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-medium text-[#7C93FF]">
                  Selected for harvesting
                </p>
                <h2 className="mt-1 text-xl font-semibold text-white">
                  {selectionSummary.totalSelected} asset
                  {selectionSummary.totalSelected !== 1 ? "s" : ""} selected
                </h2>
                <p className="mt-2 text-sm text-[#93A0BA]">
                  Potential loss harvested:{" "}
                  <span className="font-semibold text-white">
                    {formatCurrency(selectionSummary.combinedLoss)}
                  </span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 md:min-w-[320px]">
                <div className="rounded-2xl bg-white/[0.04] p-4">
                  <p className="text-xs text-[#8F9CB5]">Short-term losses</p>
                  <p className="mt-1 text-base font-semibold text-[#F87171]">
                    {formatCurrency(selectionSummary.totalSTLoss)}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.04] p-4">
                  <p className="text-xs text-[#8F9CB5]">Long-term losses</p>
                  <p className="mt-1 text-base font-semibold text-[#F87171]">
                    {formatCurrency(selectionSummary.totalLTLoss)}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="mt-6">
          <HoldingsTable
            loading={loading}
            holdings={visibleHoldings}
            selectedIds={selectedIds}
            search={search}
            filterType={filterType}
            sortKey={sortKey}
            sortDirection={sortDirection}
            hasMoreHoldings={hasMoreHoldings}
            showAllHoldings={showAllHoldings}
            onToggle={toggleSelection}
            onSearchChange={setSearch}
            onFilterChange={setFilterType}
            onSort={updateSort}
            onToggleShowAll={toggleShowAllHoldings}
/>
        </section>
      </div>
    </main>
  );
};