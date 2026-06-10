"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { TeamCategory } from "@/data/homepage";

type TeamAccordionProps = {
  categories: TeamCategory[];
};

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }
  }
};

export function TeamAccordion({ categories }: TeamAccordionProps) {
  const [openId, setOpenId] = useState(categories[0]?.id);

  return (
    <div className="team-accordion">
      {categories.map((category) => {
        const isOpen = category.id === openId;
        const hasMembers = category.members.length > 0;

        return (
          <section className="team-category" key={category.id}>
            <button
              className={`team-category__toggle${isOpen ? " is-open" : ""}${hasMembers ? "" : " is-empty"}`}
              type="button"
              aria-expanded={hasMembers ? isOpen : false}
              aria-controls={`team-panel-${category.id}`}
              onClick={() => {
                if (hasMembers) {
                  // Toggle active category or keep it open if clicked again
                  setOpenId(isOpen ? "" : category.id);
                }
              }}
            >
              <span>{category.title}</span>
              <span className="team-category__icon" aria-hidden="true">
                {isOpen ? "−" : "+"}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && hasMembers && (
                <motion.div
                  id={`team-panel-${category.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
                  className="accordion-content"
                >
                  <motion.div
                    className="team-grid"
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    style={{ paddingTop: "24px", paddingBottom: "16px" }}
                  >
                    {category.members.map((member) => (
                      <motion.article
                        className="team-card"
                        key={member.name}
                        variants={cardVariants}
                        whileHover={{ y: -6 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div style={{ overflow: "hidden", borderRadius: "var(--radius-xl)" }}>
                          <motion.img
                            alt={member.name}
                            className="team-card__image"
                            src={member.image}
                            whileHover={{ scale: 1.04 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                          />
                        </div>
                        <div className="team-card__body">
                          <h3>{member.name}</h3>
                          <p>{member.specialty}</p>
                        </div>
                      </motion.article>
                    ))}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        );
      })}
    </div>
  );
}
