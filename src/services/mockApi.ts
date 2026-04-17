import type { CapitalGainsResponse, Holding } from "../types/tax";
import { capitalGainsData, holdingsData } from "./data";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const getHoldings = async (): Promise<Holding[]> => {
  await delay(400);
  return holdingsData;
};

export const getCapitalGains = async (): Promise<CapitalGainsResponse> => {
  await delay(400);
  return capitalGainsData;
};