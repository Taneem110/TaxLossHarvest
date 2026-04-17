import { useState } from "react";

export const PageHeader = () => {
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [showDisclaimers, setShowDisclaimers] = useState(false);

  return (
    <header className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1">
          <span className="text-[18px] font-bold tracking-tight text-[#2F80FF]">
            Koin
          </span>
          <span className="text-[18px] font-bold tracking-tight text-[#F4B740]">
            X
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <h1 className="text-[18px] font-semibold text-white">Tax Harvesting</h1>

          <button
            type="button"
            onClick={() => setShowHowItWorks((prev) => !prev)}
            className="text-[10px] font-medium text-[#5B7CFF] underline underline-offset-2 hover:text-[#7C9BFF]"
          >
            How it works?
          </button>
        </div>

        {showHowItWorks && (
          <div className="rounded-[12px] border border-[#25314D] bg-[#10182B] px-4 py-3 text-[11px] leading-5 text-[#B8C2D8]">
            Tax-loss harvesting helps offset taxable capital gains by selling assets
            currently at a loss. The tool compares your capital gains before and after
            selecting holdings, so you can estimate the tax impact of harvesting.
          </div>
        )}
      </div>

      <section className="overflow-hidden rounded-[14px] border border-[#2D4EA4] bg-[#10182A]">
        <button
          type="button"
          onClick={() => setShowDisclaimers((prev) => !prev)}
          className="flex w-full items-center justify-between px-4 py-3 text-left"
        >
          <div className="flex items-center gap-2">
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#4B6BBA] text-[10px] text-[#9EB5FF]">
              i
            </span>
            <span className="text-[11px] font-medium text-[#C7D2E9]">
              Important Notes & Disclaimers
            </span>
          </div>

          <span className="text-[#8EA6E8]">
            <svg
              className={`h-4 w-4 transition-transform ${
                showDisclaimers ? "rotate-180" : "rotate-0"
              }`}
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M5 7.5L10 12.5L15 7.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>

        {showDisclaimers && (
          <div className="border-t border-[#243250] px-4 pb-4 pt-2">
            <ul className="space-y-1.5 text-[10px] leading-5 text-[#AEB9D1]">
              <li>
                - Tax-loss harvesting is currently not allowed under Indian tax
                regulations. Please consult your tax advisor before making any decisions.
              </li>
              <li>
                - Tax harvesting does not apply to derivatives or futures. These are
                handled separately as business income under tax rules.
              </li>
              <li>
                - Price and market value data may be fetched from CoinGecko, not from
                individual exchanges. As a result, values may slightly differ from the
                ones on your exchange.
              </li>
              <li>
                - Some countries do not have a short-term / long-term bifurcation. For
                now, we are calculating everything as long-term.
              </li>
              <li>
                - Only realized losses are considered for harvesting. Unrealized losses
                in held assets are not counted.
              </li>
            </ul>
          </div>
        )}
      </section>
    </header>
  );
};