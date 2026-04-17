export interface GainBucket {
  balance: number;
  gain: number;
}

export interface Holding {
  coin: string;
  coinName: string;
  logo: string;
  currentPrice: number;
  totalHolding: number;
  averageBuyPrice: number;
  stcg: GainBucket;
  ltcg: GainBucket;
}

export interface CapitalGainEntry {
  profits: number;
  losses: number;
}

export interface CapitalGainsResponse {
  capitalGains: {
    stcg: CapitalGainEntry;
    ltcg: CapitalGainEntry;
  };
}

export interface HarvestValues {
  stcg: {
    profits: number;
    losses: number;
    net: number;
  };
  ltcg: {
    profits: number;
    losses: number;
    net: number;
  };
  realisedGains: number;
}