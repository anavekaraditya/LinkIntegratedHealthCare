"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CtaButton } from "@/components/home/cta-button";
import type { ServiceItem } from "@/data/homepage";

type ServicesTabsProps = {
  items: ServiceItem[];
};

const AUTOPLAY_DURATION = 6000; // 6 seconds per tab

export function ServicesTabs({ items }: ServicesTabsProps) {
  const [activeId, setActiveId] = useState(items[0]?.id);
  const [progress, setProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  // Reset progress to 0 when active ID changes
  useEffect(() => {
    setProgress(0);
  }, [activeId]);

  // Autoplay timer progress updater
  useEffect(() => {
    if (isHovered) return;

    const step = 50; // Update progress every 50ms
    const totalSteps = AUTOPLAY_DURATION / step;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          return 100;
        }
        return prev + (100 / totalSteps);
      });
    }, step);

    return () => clearInterval(interval);
  }, [isHovered]);

  // Handle activeId change when progress completes
  useEffect(() => {
    if (progress >= 100) {
      setActiveId((currentId) => {
        const currentIndex = items.findIndex((item) => item.id === currentId);
        const nextIndex = (currentIndex + 1) % items.length;
        return items[nextIndex]?.id ?? currentId;
      });
      setProgress(0);
    }
  }, [progress, items]);

  const handleTabClick = (id: string) => {
    setActiveId(id);
    setProgress(0);
  };

  return (
    <section 
      className="section services-section" 
      id="services"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="section-shell">
        <div className="section-heading">
          <h2>Services we provide</h2>
        </div>

        <div className="services-grid">
          <div className="services-menu" role="tablist" aria-label="Service lines">
            {items.map((item) => {
              const isActive = item.id === activeItem.id;

              return (
                <div
                  key={item.id}
                  className={`service-tab${isActive ? " is-active" : ""}`}
                  style={{ position: "relative", paddingLeft: "28px" }}
                >
                  {/* Vertical Progress Background Line */}
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: "4px",
                      background: "rgba(11, 19, 23, 0.06)",
                      borderRadius: "999px"
                    }}
                  />

                  {/* Active Loading Progress Line */}
                  {isActive && (
                    <div
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: "4px",
                        background: "var(--blue-600)",
                        borderRadius: "999px",
                        transformOrigin: "top",
                        transform: `scaleY(${progress / 100})`,
                        transition: progress === 0 ? "none" : "transform 0.05s linear"
                      }}
                    />
                  )}
                  
                  <button
                    className="service-tab__title-btn"
                    onClick={() => handleTabClick(item.id)}
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`service-panel-${item.id}`}
                    id={`service-tab-${item.id}`}
                    type="button"
                    style={{
                      background: "none",
                      border: "none",
                      padding: "8px 0",
                      width: "100%",
                      textAlign: "left",
                      cursor: "pointer",
                      display: "block"
                    }}
                  >
                    <span className="service-tab__title">{item.title}</span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as const }}
                        style={{ overflow: "hidden" }}
                      >
                        <div style={{ padding: "8px 0 12px", display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-start" }}>
                          <p className="service-tab__description">{item.description}</p>
                          <CtaButton href={item.ctaHref} variant="pill">
                            {item.ctaLabel}
                          </CtaButton>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div
            className="services-visual"
            id={`service-panel-${activeItem.id}`}
            role="tabpanel"
            aria-labelledby={`service-tab-${activeItem.id}`}
          >
            <AnimatePresence>
              <motion.img
                key={activeItem.id}
                alt={activeItem.imageAlt}
                className="services-visual__image"
                src={activeItem.image}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
