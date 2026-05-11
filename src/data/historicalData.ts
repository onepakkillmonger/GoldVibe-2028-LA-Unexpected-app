/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SportHistory } from '../types';

export const USA_HISTORICAL_DATA: SportHistory[] = [
  {
    name: "Swimming",
    isParalympic: false,
    requiresQualification: true,
    description: "Traditionally a powerhouse for Team USA. Requires rigorous Olympic Trials.",
    performanceHistory: [
      { year: 2012, medals: { gold: 16, silver: 9, bronze: 6, total: 31 } },
      { year: 2016, medals: { gold: 16, silver: 8, bronze: 9, total: 33 } },
      { year: 2020, medals: { gold: 11, silver: 10, bronze: 9, total: 30 } },
      { year: 2024, medals: { gold: 8, silver: 13, bronze: 7, total: 28 } },
    ],
    participationGrowth: 0.2,
  },
  {
    name: "Athletics (Track & Field)",
    isParalympic: false,
    requiresQualification: true,
    description: "The crown jewel of the Summer Games for Team USA.",
    performanceHistory: [
      { year: 2012, medals: { gold: 9, silver: 13, bronze: 7, total: 29 } },
      { year: 2016, medals: { gold: 13, silver: 10, bronze: 9, total: 32 } },
      { year: 2020, medals: { gold: 7, silver: 12, bronze: 7, total: 26 } },
      { year: 2024, medals: { gold: 14, silver: 11, bronze: 9, total: 34 } },
    ],
    participationGrowth: 0.15,
  },
  {
    name: "Gymnastics",
    isParalympic: false,
    requiresQualification: true,
    description: "Highly competitive, requires qualification through world championships and trials.",
    performanceHistory: [
      { year: 2012, medals: { gold: 3, silver: 1, bronze: 2, total: 6 } },
      { year: 2016, medals: { gold: 4, silver: 6, bronze: 2, total: 12 } },
      { year: 2020, medals: { gold: 2, silver: 2, bronze: 2, total: 6 } },
      { year: 2024, medals: { gold: 3, silver: 1, bronze: 6, total: 10 } },
    ],
    participationGrowth: 0.3,
  },
  {
    name: "Basketball",
    isParalympic: false,
    requiresQualification: true,
    description: "Domestic dominance, but international competition is closing the gap.",
    performanceHistory: [
      { year: 2012, medals: { gold: 2, silver: 0, bronze: 0, total: 2 } },
      { year: 2016, medals: { gold: 2, silver: 0, bronze: 0, total: 2 } },
      { year: 2020, medals: { gold: 2, silver: 0, bronze: 0, total: 2 } },
      { year: 2024, medals: { gold: 2, silver: 0, bronze: 0, total: 2 } },
    ],
    participationGrowth: 0.1,
  },
  {
    name: "Para Swimming",
    isParalympic: true,
    requiresQualification: true,
    description: "Huge growth area for Team USA in the Paralympics.",
    performanceHistory: [
      { year: 2012, medals: { gold: 14, silver: 13, bronze: 14, total: 41 } },
      { year: 2016, medals: { gold: 15, silver: 10, bronze: 12, total: 37 } },
      { year: 2020, medals: { gold: 15, silver: 10, bronze: 10, total: 35 } },
      { year: 2024, medals: { gold: 10, silver: 11, bronze: 9, total: 30 } },
    ],
    participationGrowth: 0.45,
  },
  {
    name: "Para Athletics",
    isParalympic: true,
    requiresQualification: true,
    description: "Consistent performance across track and field events.",
    performanceHistory: [
      { year: 2012, medals: { gold: 9, silver: 6, bronze: 13, total: 28 } },
      { year: 2016, medals: { gold: 16, silver: 15, bronze: 11, total: 42 } },
      { year: 2020, medals: { gold: 10, silver: 17, bronze: 14, total: 41 } },
      { year: 2024, medals: { gold: 8, silver: 11, bronze: 10, total: 29 } },
    ],
    participationGrowth: 0.35,
  },
  {
    name: "Surfing",
    isParalympic: false,
    requiresQualification: true,
    description: "Newer sport, LA 2028 will be a home-surf advantage.",
    performanceHistory: [
      { year: 2020, medals: { gold: 1, silver: 0, bronze: 0, total: 1 } },
      { year: 2024, medals: { gold: 1, silver: 0, bronze: 0, total: 1 } },
    ],
    participationGrowth: 0.6,
  },
  {
    name: "Skateboarding",
    isParalympic: false,
    requiresQualification: true,
    description: "Rising popularity among youth, home court advantage in LA.",
    performanceHistory: [
      { year: 2020, medals: { gold: 0, silver: 0, bronze: 2, total: 2 } },
      { year: 2024, medals: { gold: 0, silver: 2, bronze: 1, total: 3 } },
    ],
    participationGrowth: 0.7,
  },
  {
    name: "Wheelchair Basketball",
    isParalympic: true,
    requiresQualification: true,
    description: "Dominant Paralympic sport for the US.",
    performanceHistory: [
      { year: 2012, medals: { gold: 0, silver: 0, bronze: 1, total: 1 } },
      { year: 2016, medals: { gold: 2, silver: 0, bronze: 0, total: 2 } },
      { year: 2020, medals: { gold: 1, silver: 0, bronze: 1, total: 2 } },
      { year: 2024, medals: { gold: 1, silver: 1, bronze: 0, total: 2 } },
    ],
    participationGrowth: 0.25,
  }
];
