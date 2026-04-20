"use client";

import { useState } from "react";
import { CtaButton } from "@/components/home/cta-button";
import type { ServiceItem } from "@/data/homepage";

type ServicesTabsProps = {
  items: ServiceItem[];
};

export function ServicesTabs({ items }: ServicesTabsProps) {
  const [activeId, setActiveId] = useState(items[0]?.id);
  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  return (
    <section className="section services-section" id="services">
      <div className="section-shell split-layout">
        <div className="services-copy">
          <div className="section-heading">
            <h2>Services we provide</h2>
          </div>

          <div className="services-menu" role="tablist" aria-label="Service lines">
            {items.map((item) => {
              const isActive = item.id === activeItem.id;

              return (
                <button
                  key={item.id}
                  className={`service-tab${isActive ? " is-active" : ""}`}
                  onClick={() => setActiveId(item.id)}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`service-panel-${item.id}`}
                  id={`service-tab-${item.id}`}
                  type="button"
                >
                  <span className="service-tab__title">{item.title}</span>
                  {isActive ? (
                    <>
                      <span className="service-tab__description">{item.description}</span>
                      <CtaButton href={item.ctaHref} variant="pill">
                        {item.ctaLabel}
                      </CtaButton>
                    </>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="services-visual"
          id={`service-panel-${activeItem.id}`}
          role="tabpanel"
          aria-labelledby={`service-tab-${activeItem.id}`}
        >
          <img
            alt={activeItem.imageAlt}
            className="services-visual__image"
            src={activeItem.image}
          />
        </div>
      </div>
    </section>
  );
}
