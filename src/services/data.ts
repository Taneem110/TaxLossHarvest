import type { CapitalGainsResponse, Holding } from "../types/tax";

export const holdingsData: Holding[] = [
  {
    coin: "BTC",
    coinName: "Bitcoin",
    logo: "https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png?1696501400",
    currentPrice: 81577.21,
    totalHolding: 0.637876,
    averageBuyPrice: 83458.86,
    stcg: {
      balance: 0.3338,
      gain: -1200,
    },
    ltcg: {
      balance: 0.3007,
      gain: 2400,
    },
  },
  {
    coin: "ETH",
    coinName: "Ethereum",
    logo: "https://coin-images.coingecko.com/coins/images/279/large/ethereum.png?1696501628",
    currentPrice: 1646.21,
    totalHolding: 5.67366,
    averageBuyPrice: 2054.82,
    stcg: {
      balance: 2.3232,
      gain: 55320.15,
    },
    ltcg: {
      balance: 3.2454,
      gain: 8239.29,
    },
  },
  {
    coin: "USDT",
    coinName: "Tether",
    logo: "https://coin-images.coingecko.com/coins/images/325/large/Tether.png?1696501661",
    currentPrice: 1.02,
    totalHolding: 3096.54,
    averageBuyPrice: 1.08,
    stcg: {
      balance: 2091.23,
      gain: -1200,
    },
    ltcg: {
      balance: 902.47,
      gain: -2400,
    },
  },
  {
    coin: "MATIC",
    coinName: "Polygon",
    logo: "https://coin-images.coingecko.com/coins/images/4713/large/polygon.png?1698233745",
    currentPrice: 2.11,
    totalHolding: 2210,
    averageBuyPrice: 2.65,
    stcg: {
      balance: 802.12,
      gain: -1200,
    },
    ltcg: {
      balance: 1402,
      gain: 2400,
    },
  },
  {
    coin: "ETH",
    coinName: "Ethereum",
    logo: "https://coin-images.coingecko.com/coins/images/279/large/ethereum.png?1696501628",
    currentPrice: 1646.21,
    totalHolding: 5.67366,
    averageBuyPrice: 2054.82,
    stcg: {
      balance: 2.3232,
      gain: 55320.15,
    },
    ltcg: {
      balance: 3.2454,
      gain: 8239.29,
    },
  },
  {
    coin: "USDT",
    coinName: "Tether",
    logo: "https://coin-images.coingecko.com/coins/images/325/large/Tether.png?1696501661",
    currentPrice: 1.02,
    totalHolding: 3096.54,
    averageBuyPrice: 1.08,
    stcg: {
      balance: 2091.23,
      gain: -1200,
    },
    ltcg: {
      balance: 902.47,
      gain: -2400,
    },
  },
];

export const capitalGainsData: CapitalGainsResponse = {
  capitalGains: {
    stcg: {
      profits: 1540,
      losses: 743,
    },
    ltcg: {
      profits: 1200,
      losses: 650,
    },
  },
};