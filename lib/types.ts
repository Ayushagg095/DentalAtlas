export type Feature = { id: string; tooth: string; category: string; feature: string; value: string };
export type DataSet = { version: string; source: string; teeth: string[]; features: Feature[] };
