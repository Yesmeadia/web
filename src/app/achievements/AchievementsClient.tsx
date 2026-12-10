"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AchievementPoster, achievementPosters } from "@/data/achievements";

export default function AchievementsClient() {
  const [activePoster, setActivePoster] = useState<AchievementPoster | null>(null);

  useEffect(() => {
    if (!activePoster) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActivePoster(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePoster]);

  return (
    <section className="wrapper_section">
      <div className="achievements_section">
        <div className="achievements_intro">
          <h2>Celebrating Student Excellence</h2>
          <p>
            Highlighting remarkable national and competitive examination achievements
            by students across YES India Foundation institutions.
          </p>
        </div>

        <div className="achievements_grid">
          {achievementPosters.map((poster, index) => (
            <article
              key={poster.id}
              className="achievement_card"
              onClick={() => setActivePoster(poster)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActivePoster(poster);
                }
              }}
              aria-label={`View ${poster.name} - ${poster.achievement}`}
            >
              <div className="poster_wrapper">
                <Image
                  src={poster.imageUrl}
                  alt={poster.alt}
                  width={900}
                  height={1100}
                  sizes="(max-width: 768px) 50vw, 500px"
                  loading={index < 2 ? "eager" : "lazy"}
                  style={{ width: "100%", height: "auto" }}
                />
              </div>
              <div className="card_meta">
                <h3>{poster.name}</h3>
                <p className="achievement_text">{poster.achievement}</p>
                <p className="school_name">{poster.schoolName}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activePoster && (
        <div
          className="achievement_lightbox"
          onClick={() => setActivePoster(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${activePoster.name} - ${activePoster.achievement}`}
        >
          <div className="lightbox_inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox_close"
              onClick={() => setActivePoster(null)}
              aria-label="Close poster preview"
            >
              ×
            </button>
            <Image
              src={activePoster.imageUrl}
              alt={activePoster.alt}
              width={1200}
              height={1500}
              sizes="90vw"
              priority
            />
            <div className="lightbox_caption">
              {activePoster.name} — {activePoster.achievement} ({activePoster.schoolName})
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
