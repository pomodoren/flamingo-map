/*
 * Highlight class for a day count in the sidebar tables: the more protest
 * days, the stronger the badge. Thresholds differ per table because
 * countries add up many cities.
 */

export const CITY_LEVELS = { high: 20, medium: 10 };
export const COUNTRY_LEVELS = { high: 50, medium: 15 };

export function getStatLevelClass(days, levels) {
  if (days >= levels.high) return "stat-level stat-level-high";
  if (days >= levels.medium) return "stat-level stat-level-medium";
  return "stat-level";
}
