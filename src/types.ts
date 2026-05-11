/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MedalCount {
  gold: number;
  silver: number;
  bronze: number;
  total: number;
}

export interface SportHistory {
  sport: number | string; // id or name
  name: string;
  isParalympic: boolean;
  requiresQualification: boolean;
  performanceHistory: {
    year: number;
    medals: MedalCount;
  }[];
  participationGrowth: number; // 0-1 percentage or index
  description: string;
}

export interface PredictionResult {
  sportName: string;
  expectedMedals: MedalCount;
  confidence: number; // 0-1
  reasoning: string;
  isBreakout: boolean;
  isParalympic: boolean;
}
