"use client";

import { useState } from "react";
import type { TeamCategory } from "@/data/homepage";

type TeamAccordionProps = {
  categories: TeamCategory[];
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
                  setOpenId(category.id);
                }
              }}
            >
              <span>{category.title}</span>
              <span className="team-category__icon" aria-hidden="true">
                {isOpen ? "−" : "+"}
              </span>
            </button>

            {isOpen ? (
              <div className="team-grid" id={`team-panel-${category.id}`}>
                {category.members.map((member) => (
                  <article className="team-card" key={member.name}>
                    <img
                      alt={member.name}
                      className="team-card__image"
                      src={member.image}
                    />
                    <div className="team-card__body">
                      <h3>{member.name}</h3>
                      <p>{member.specialty}</p>
                    </div>
                  </article>
                ))}
              </div>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}
