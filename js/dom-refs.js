/*
 * Every DOM element the app reads or writes to, looked up once here so
 * the rest of the code just imports the reference it needs instead of
 * repeating `document.getElementById(...)` everywhere.
 */

export const mapElement = document.getElementById("map");

export const cityDetailsDialogElement = document.getElementById(
  "city-details-dialog"
);
export const cityDetailsDialogContentElement = document.getElementById(
  "city-details-dialog-content"
);
export const cityDetailsGalleryElement = document.getElementById(
  "city-details-gallery"
);
export const cityDetailsGalleryTitleElement = document.getElementById(
  "city-details-gallery-title"
);
export const cityDetailsGalleryFrameElement = document.getElementById(
  "city-details-gallery-frame"
);
export const cityDetailsGalleryExternalElement = document.getElementById(
  "city-details-gallery-external"
);

export const photoViewerElement = document.getElementById("photo-viewer");
export const photoGalleryElement = document.getElementById("photo-gallery");
export const photoGalleryListElement = document.getElementById(
  "photo-gallery-list"
);
export const photoGalleryFiltersElement = document.getElementById(
  "photo-gallery-filters"
);
export const photoGalleryToggleElement = document.getElementById(
  "photo-gallery-toggle"
);

export const messageElement = document.getElementById("map-message");

export const visibleCountElement = document.getElementById("visible-count");
export const protestCountElement = document.getElementById("protest-count");
export const plannedCountElement = document.getElementById("planned-count");
export const countryCountElement = document.getElementById("country-count");
export const countryStatsBodyElement = document.getElementById(
  "country-stats-body"
);
export const cityStatsCountElement = document.getElementById(
  "city-stats-count"
);
export const cityStatsBodyElement = document.getElementById("city-stats-body");
export const protestTimelineElement = document.getElementById(
  "protest-timeline"
);

export const panelElement = document.getElementById("map-panel");
export const sidebarHandleElement = document.getElementById("sidebar-handle");
export const closePanelElement = document.getElementById("close-panel");

export const upcomingRailElement = document.getElementById("upcoming-rail");
export const upcomingListElement = document.getElementById("upcoming-list");
export const upcomingToggleElement = document.getElementById("toggle-upcoming");
export const upcomingCountElement = document.getElementById("upcoming-count");

export const statusFilters = Array.from(
  document.querySelectorAll(".status-filter")
);

export const citySearchElement = document.getElementById("city-search");
export const citySearchResultsElement = document.getElementById(
  "city-search-results"
);

export const openSubmitDialogButton = document.getElementById(
  "open-submit-dialog"
);
export const submitProtestDialogElement = document.getElementById(
  "submit-protest-dialog"
);
export const submitFormFrameElement = document.getElementById(
  "submit-form-frame"
);
export const submitFormEmptyElement = document.getElementById(
  "submit-form-empty"
);
