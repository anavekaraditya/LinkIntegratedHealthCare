"use client";

import { useState } from "react";
import type { LocationItem } from "@/data/homepage";

type LocationMapProps = {
  background: string;
  markerIcon: string;
  directionsIcon: string;
  locations: LocationItem[];
};

export function LocationMap({
  background,
  markerIcon,
  directionsIcon,
  locations
}: LocationMapProps) {
  const [activeLocationId, setActiveLocationId] = useState(locations[0]?.id);
  const activeLocation =
    locations.find((location) => location.id === activeLocationId) ?? locations[0];

  return (
    <div className="county-section__content">
      <div className="county-map county-map--full">
        <img
          alt="Map-style illustration showing Link Integrated Healthcare coverage area"
          className="county-map__background"
          src={background}
        />

        {locations.map((location) => {
          const isActive = location.id === activeLocation.id;

          return (
            <button
              aria-label={`Show details for ${location.city}`}
              aria-pressed={isActive}
              className={`county-map__pin${isActive ? " is-active" : ""}`}
              key={location.id}
              onClick={() => setActiveLocationId(location.id)}
              style={{ left: location.markerLeft, top: location.markerTop }}
              type="button"
            >
              <img alt="" src={markerIcon} />
            </button>
          );
        })}
      </div>

      <div className="location-tabs" role="tablist" aria-label="Office locations">
        {locations.map((location) => {
          const isActive = location.id === activeLocation.id;

          return (
            <button
              aria-controls={`location-panel-${location.id}`}
              aria-selected={isActive}
              className={`location-tab${isActive ? " is-active" : ""}`}
              id={`location-tab-${location.id}`}
              key={location.id}
              onClick={() => setActiveLocationId(location.id)}
              role="tab"
              type="button"
            >
              {location.city}
            </button>
          );
        })}
      </div>

      <div
        className="location-table"
        id={`location-panel-${activeLocation.id}`}
        role="tabpanel"
        aria-labelledby={`location-tab-${activeLocation.id}`}
      >
        <div className="location-table__header" role="row">
          <span role="columnheader">Address</span>
          <span role="columnheader">Phone</span>
          <span role="columnheader">Open Hours</span>
          <span role="columnheader">Directions</span>
        </div>

        <div className="location-table__row" role="row">
          <div role="cell">
            <strong>{activeLocation.city}</strong>
            <p>{activeLocation.address}</p>
          </div>
          <p role="cell">{activeLocation.phone}</p>
          <p role="cell">{activeLocation.hours}</p>
          <a
            aria-label={`Get directions to ${activeLocation.city}`}
            className="directions-link"
            href={activeLocation.directionsHref}
            role="cell"
            target="_blank"
            rel="noreferrer"
          >
            <img alt="" src={directionsIcon} />
          </a>
        </div>
      </div>
    </div>
  );
}
