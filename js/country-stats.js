/*
 * Collapsible per-country table in the sidebar. Uses the same calculation
 * as the headline stats, so the columns add up to the totals above it.
 */

import { calculateProtestStatistics } from "./protest-stats.js";
import { COUNTRY_LEVELS, getStatLevelClass } from "./stat-level.js";
import { escapeHtml } from "./text-format.js";

export function calculateCountryStatistics(features) {
  const featuresByCountry = new Map();

  for (const feature of features) {
    const country = feature.get("country") || "I panjohur";
    const group = featuresByCountry.get(country) ?? [];

    group.push(feature);
    featuresByCountry.set(country, group);
  }

  return [...featuresByCountry]
    .map(([country, group]) => ({
      country,
      ...calculateProtestStatistics(group),
    }))
    .sort(
      (first, second) =>
        second.actualDays - first.actualDays ||
        second.plannedDays - first.plannedDays ||
        first.country.localeCompare(second.country)
    );
}

export function renderCountryStatistics(bodyElement, countElement, features) {
  if (!bodyElement) return;

  const countries = calculateCountryStatistics(features);

  if (countElement) {
    countElement.textContent = String(countries.length);
  }

  bodyElement.innerHTML = countries
    .map(
      ({ country, cities, actualDays, plannedDays }) => `
        <tr>
          <th scope="row">${escapeHtml(country)}</th>
          <td>${cities}</td>
          <td>
            <strong class="${getStatLevelClass(actualDays, COUNTRY_LEVELS)}">${actualDays}</strong>${
              plannedDays
                ? `<span class="stat-planned country-stats-planned"><span class="visually-hidden"> të planifikuara: </span>+${plannedDays}</span>`
                : ""
            }
          </td>
        </tr>`
    )
    .join("");
}
