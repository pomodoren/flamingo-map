/*
 * Collapsible per-city table in the sidebar. Uses the same calculation as
 * the headline stats, so the columns add up to the totals above it.
 */

import { calculateProtestStatistics } from "./protest-stats.js";
import { CITY_LEVELS, getStatLevelClass } from "./stat-level.js";
import { escapeHtml } from "./text-format.js";

export function calculateCityStatistics(features) {
  return features
    .map(feature => ({
      city: feature.get("city") || "Qytet i panjohur",
      country: feature.get("country") || "",
      ...calculateProtestStatistics([feature]),
    }))
    .sort(
      (first, second) =>
        second.actualDays - first.actualDays ||
        second.plannedDays - first.plannedDays ||
        first.city.localeCompare(second.city)
    );
}

export function renderCityStatistics(bodyElement, countElement, features) {
  if (!bodyElement) return;

  const cities = calculateCityStatistics(features);

  if (countElement) {
    countElement.textContent = String(cities.length);
  }

  bodyElement.innerHTML = cities
    .map(
      ({ city, country, actualDays, plannedDays }) => `
        <tr>
          <th scope="row">
            ${escapeHtml(city)}
            <span class="city-stats-country">${escapeHtml(country)}</span>
          </th>
          <td>
            <strong class="${getStatLevelClass(actualDays, CITY_LEVELS)}">${actualDays}</strong>${
              plannedDays
                ? `<span class="stat-planned country-stats-planned"><span class="visually-hidden"> të planifikuara: </span>+${plannedDays}</span>`
                : ""
            }
          </td>
        </tr>`
    )
    .join("");
}
