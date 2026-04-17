import type { CapitalGainsResponse, Holding, HarvestValues } from "../types/tax";

export const getBaseHarvestValues = (
  capitalGains: CapitalGainsResponse
): HarvestValues => {
  const stProfits = capitalGains.capitalGains.stcg.profits;
  const stLosses = capitalGains.capitalGains.stcg.losses;
  const ltProfits = capitalGains.capitalGains.ltcg.profits;
  const ltLosses = capitalGains.capitalGains.ltcg.losses;

  const stNet = stProfits - stLosses;
  const ltNet = ltProfits - ltLosses;

  return {
    stcg: {
      profits: stProfits,
      losses: stLosses,
      net: stNet,
    },
    ltcg: {
      profits: ltProfits,
      losses: ltLosses,
      net: ltNet,
    },
    realisedGains: stNet + ltNet,
  };
};

export const getPostHarvestValues = (
  capitalGains: CapitalGainsResponse,
  selectedHoldings: Holding[]
): HarvestValues => {
  const base = getBaseHarvestValues(capitalGains);

  let stProfits = base.stcg.profits;
  let stLosses = base.stcg.losses;
  let ltProfits = base.ltcg.profits;
  let ltLosses = base.ltcg.losses;

  selectedHoldings.forEach((holding) => {
    if (holding.stcg.gain > 0) {
      stProfits -= holding.stcg.gain;
    } else {
      stLosses += Math.abs(holding.stcg.gain);
    }

    if (holding.ltcg.gain > 0) {
      ltProfits -= holding.ltcg.gain;
    } else {
      ltLosses += Math.abs(holding.ltcg.gain);
    }
  });

  const stNet = stProfits - stLosses;
  const ltNet = ltProfits - ltLosses;

  return {
    stcg: {
      profits: stProfits,
      losses: stLosses,
      net: stNet,
    },
    ltcg: {
      profits: ltProfits,
      losses: ltLosses,
      net: ltNet,
    },
    realisedGains: stNet + ltNet,
  };
};