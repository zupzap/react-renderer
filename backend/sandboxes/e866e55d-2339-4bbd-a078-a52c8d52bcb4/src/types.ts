export type AssetType = 'Stock' | 'Mutual Fund';

export type FilterType = 'All' | AssetType;

export interface Asset {
  id: string;
  name: string;
  ticker: string;
  type: AssetType;
  quantity: number;
  avgCostPrice: number;
  currentPrice: number;
  dayChange: number;
}
