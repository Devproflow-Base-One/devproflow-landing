export type InvestPoolEvidence = 'verified-public-pricing' | 'pipeline-assumption';

export type InvestPoolInput = {
  key: string;
  label: string;
  baseM12MrrUsd: number;
  baseYear1Usd: number;
  evidence: InvestPoolEvidence;
  publicState: string;
};

export type InvestPoolEntry = InvestPoolInput & {
  entryValUsd: number;
  poolCapUsd: number;
  ratePerOnePercentUsd: number;
};

const inputs: InvestPoolInput[] = [
  {
    key: 'marktbit',
    label: 'MarktBit',
    baseM12MrrUsd: 670,
    baseYear1Usd: 3400,
    evidence: 'verified-public-pricing',
    publicState: 'live · public pricing verified',
  },
  {
    key: 'auroratoday',
    label: 'AuroraToday',
    baseM12MrrUsd: 1074,
    baseYear1Usd: 5700,
    evidence: 'verified-public-pricing',
    publicState: 'live · public pricing verified',
  },
  {
    key: 'nutrigo',
    label: 'NutriGo (B2C + dapur)',
    baseM12MrrUsd: 1690,
    baseYear1Usd: 8800,
    evidence: 'pipeline-assumption',
    publicState: 'pipeline assumption · public surface offline',
  },
  {
    key: 'goodsbooks',
    label: 'Goods & Books',
    baseM12MrrUsd: 700,
    baseYear1Usd: 3500,
    evidence: 'pipeline-assumption',
    publicState: 'live product · pricing not yet public',
  },
  {
    key: 'paybridge',
    label: 'PayBridge',
    baseM12MrrUsd: 300,
    baseYear1Usd: 1500,
    evidence: 'pipeline-assumption',
    publicState: 'live audience surface · monetization reserved',
  },
  {
    key: 'extension-network',
    label: 'Extension network',
    baseM12MrrUsd: 200,
    baseYear1Usd: 1000,
    evidence: 'pipeline-assumption',
    publicState: 'pipeline · 2 live CWS listings verified',
  },
  {
    key: 'luminaflix',
    label: 'LuminaFlix',
    baseM12MrrUsd: 120,
    baseYear1Usd: 600,
    evidence: 'pipeline-assumption',
    publicState: 'live audience surface · monetization reserved',
  },
  {
    key: 'pdf-studio',
    label: 'PDF Studio',
    baseM12MrrUsd: 100,
    baseYear1Usd: 500,
    evidence: 'pipeline-assumption',
    publicState: 'pipeline assumption · public surface offline',
  },
];

export const INVEST_POOL: InvestPoolEntry[] = inputs.map((entry) => {
  const entryValUsd = Math.round(entry.baseM12MrrUsd * 18);
  return {
    ...entry,
    entryValUsd,
    poolCapUsd: Math.round(entryValUsd * 0.3),
    ratePerOnePercentUsd: entryValUsd / 100,
  };
});

export const INVEST_POOL_BY_KEY = Object.fromEntries(
  INVEST_POOL.map((entry) => [entry.key, entry]),
) as Record<string, InvestPoolEntry>;


export const LONG_TAIL_PROJECTION = {
  baseM12MrrUsd: 150,
  baseYear1Usd: 700,
} as const;

export const INVEST_POOL_TOTALS = {
  combinedM12MrrUsd: INVEST_POOL.reduce((sum, entry) => sum + entry.baseM12MrrUsd, 0),
  combinedYear1Usd: INVEST_POOL.reduce((sum, entry) => sum + entry.baseYear1Usd, 0),
  combinedEntryValUsd: INVEST_POOL.reduce((sum, entry) => sum + entry.entryValUsd, 0),
  maxPoolUsd: INVEST_POOL.reduce((sum, entry) => sum + entry.poolCapUsd, 0),
  verifiedPublicPricingCount: INVEST_POOL.filter((entry) => entry.evidence === 'verified-public-pricing').length,
  pipelineAssumptionCount: INVEST_POOL.filter((entry) => entry.evidence === 'pipeline-assumption').length,
  surfaceCount: INVEST_POOL.length,
};
