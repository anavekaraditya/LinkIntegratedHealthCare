"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { LocationItem } from "@/data/homepage";
import { CtaButton } from "@/components/home/cta-button";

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
    <div className="location-snapshot-layout">
      {/* Left Panel: Locations navigation & CTA */}
      <div className="location-snapshot-left">
        <div className="location-snapshot-list" role="tablist" aria-label="Office locations">
          {locations.map((location) => {
            const isActive = location.id === activeLocation.id;

            return (
              <button
                aria-controls={`location-panel-${location.id}`}
                aria-selected={isActive}
                className={`location-snapshot-item-btn${isActive ? " is-active" : ""}`}
                id={`location-tab-${location.id}`}
                key={location.id}
                onClick={() => setActiveLocationId(location.id)}
                role="tab"
                type="button"
              >
                <span className="location-snapshot-item-city">{location.city}</span>
                <span className="location-snapshot-item-arrow" aria-hidden="true">→</span>
                {isActive && (
                  <motion.div
                    layoutId="activeLocationUnderline"
                    className="location-snapshot-item-active-bg"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
        <div className="location-snapshot-left-cta">
          <CtaButton href="/contact" variant="pill">
            Request Appointment
          </CtaButton>
        </div>
      </div>

      {/* Right Panel: Divider and Details/Map Snapshot */}
      <div className="location-snapshot-right">
        {/* Right Panel Top Header */}
        <div className="location-snapshot-right-header">
          <span className="location-snapshot-header-brand">Link Integrated Healthcare</span>
          <span className="location-snapshot-header-tag">{activeLocation.city} Office</span>
        </div>

        {/* Right Panel Middle: Map Area */}
        <div className="location-snapshot-map-container">
          <iframe
            title={`${activeLocation.city} Office Map`}
            width="100%"
            height="100%"
            style={{ border: 0, display: "block" }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(
              activeLocation.address.toLowerCase().includes("soon")
                ? `${activeLocation.city.split("(")[0].trim()}, CA`
                : activeLocation.address
            )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
          />
        </div>

        {/* Right Panel Bottom: 4-Column Details Strip */}
        <div
          className="location-snapshot-details-grid"
          id={`location-panel-${activeLocation.id}`}
          role="tabpanel"
          aria-labelledby={`location-tab-${activeLocation.id}`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLocation.id}
              className="location-snapshot-details-wrapper"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
            >
              <div className="location-detail-col">
                <span className="location-detail-col__label">Address</span>
                <p className="location-detail-col__value">{activeLocation.address}</p>
              </div>

              <div className="location-detail-col">
                <span className="location-detail-col__label">Phone</span>
                <p className="location-detail-col__value">{activeLocation.phone}</p>
              </div>

              <div className="location-detail-col">
                <span className="location-detail-col__label">Open Hours</span>
                <p className="location-detail-col__value">{activeLocation.hours}</p>
              </div>

              <div className="location-detail-col">
                <span className="location-detail-col__label">Directions</span>
                <a
                  aria-label={`Get directions to ${activeLocation.city}`}
                  className="location-detail-col__value directions-action-link"
                  href={activeLocation.directionsHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  Get Directions ↗
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
