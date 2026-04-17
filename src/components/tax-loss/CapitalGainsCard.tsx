import type { HarvestValues } from "../../types/tax";

interface CapitalGainsCardProps {
  title: string;
  variant: "dark" | "blue";
  data: HarvestValues | null;
  savings?: number;
}

const formatCurrency = (value: number) => {
  const sign = value < 0 ? "-" : "";
  return `${sign}$${Math.abs(value).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
};

export const CapitalGainsCard = ({
  title,
  variant,
  data,
  savings = 0,
}: CapitalGainsCardProps) => {
  const isBlue = variant === "blue";

  const cardClass = isBlue
    ? "bg-gradient-to-br from-[#2F80FF] via-[#2B78F2] to-[#1F6BFF] border border-[#4D8DFF]"
    : "bg-[#151B2E] border border-[#222B45]";

  if (!data) {
    return (
      <div className={`rounded-[18px] p-5 ${cardClass}`}>
        <p className="text-sm text-white/70">Loading...</p>
      </div>
    );
  }

  return (
    <section className={`rounded-[18px] p-5 ${cardClass}`}>
      <div className="grid grid-cols-[1fr_auto_auto] items-end gap-4 border-b border-white/10 pb-3">
        <h2 className="text-[14px] font-semibold text-white">{title}</h2>
        <span className="text-[10px] text-white/70">Short-term</span>
        <span className="text-[10px] text-white/70">Long-term</span>
      </div>

      <div className="space-y-3 pt-4">
        <div className="grid grid-cols-[1fr_auto_auto] items-center gap-4">
          <span className={`${isBlue ? "text-white/75" : "text-[#8D97AE]"} text-[11px]`}>
            Profits
          </span>
          <span className="text-[11px] font-medium text-white">
            {formatCurrency(data.stcg.profits)}
          </span>
          <span className="text-[11px] font-medium text-white">
            {formatCurrency(data.ltcg.profits)}
          </span>
        </div>

        <div className="grid grid-cols-[1fr_auto_auto] items-center gap-4">
          <span className={`${isBlue ? "text-white/75" : "text-[#8D97AE]"} text-[11px]`}>
            Losses
          </span>
          <span className="text-[11px] font-medium text-white">
            {formatCurrency(-data.stcg.losses)}
          </span>
          <span className="text-[11px] font-medium text-white">
            {formatCurrency(-data.ltcg.losses)}
          </span>
        </div>

        <div className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b border-white/10 pb-3">
          <span className={`${isBlue ? "text-white/85" : "text-white"} text-[11px] font-medium`}>
            Net Capital Gains
          </span>
          <span className="text-[11px] font-semibold text-white">
            {formatCurrency(data.stcg.net)}
          </span>
          <span className="text-[11px] font-semibold text-white">
            {formatCurrency(data.ltcg.net)}
          </span>
        </div>

        <div className="flex items-end justify-between gap-4 pt-1">
          <span className={`${isBlue ? "text-white/90" : "text-white"} text-[12px] font-semibold`}>
            {isBlue ? "Effective Capital Gains:" : "Realised Capital Gains:"}
          </span>

          <span className="text-[28px] font-bold leading-none tracking-tight text-white">
            {formatCurrency(isBlue ? data.realisedGains : data.realisedGains)}
          </span>
        </div>

        {isBlue && savings > 0 && (
          <div className="flex items-center gap-2 pt-1 text-[11px] text-white/90">
            <span>✦</span>
            <span>You are going to save upto ${savings.toLocaleString("en-US")}</span>
          </div>
        )}
      </div>
    </section>
  );
};