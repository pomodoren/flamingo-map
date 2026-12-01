import { countProtestDaysBySchedule } from "./protest-schedule.js";

export function calculateProtestStatistics(features) {
  const stats = {
    cities: features.length,
    // Days already confirmed/active/tentative/completed — the headline
    // number. Planned days are tracked separately below so they don't
    // inflate it, matching how the map markers split "actual" vs "planned".
    actualDays: 0,
    plannedDays: 0,
  };

  for (const feature of features) {
    const protests = feature.get("protests") || [];

    // Each date counts once per city, however many entries cover it.
    const { actual, planned } = countProtestDaysBySchedule(protests);

    stats.actualDays += actual;
    stats.plannedDays += planned;
  }

  return stats;
}
