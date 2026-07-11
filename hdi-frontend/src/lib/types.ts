export interface PredictionInput {
  life_expectancy: number;
  expected_schooling: number;
  mean_schooling: number;
  gni_per_capita: number;
}

export interface FeatureDetail {
  value: number;
  weight: number;
  contribution: number;
}

export interface PredictionResult {
  hdi_score: number;
  category: string;
  color: string;
  features: Record<string, FeatureDetail>;
  inputs: PredictionInput;
}

export interface SampleCountry {
  name: string;
  flag: string;
  hdi: string;
  inputs: PredictionInput;
}
