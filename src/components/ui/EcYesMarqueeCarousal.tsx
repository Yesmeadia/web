"use client";

import { useState } from "react";
import "./EcYesMarqueeCarousal.scss";

interface LogoEntry {
  name: string;
  src: string;
}

interface CategoryGroup {
  category: string;
  logos: LogoEntry[];
}

const ecYesCategories: CategoryGroup[] = [
  {
    category: "Foundational Readiness",
    logos: [
      { name: "Alpha.B", src: "/owl_carousal/ecyes/alpha_b.png" },
      { name: "Happy Hub", src: "/owl_carousal/ecyes/happy_hub.png" },
    ],
  },
  {
    category: "Cognitive Competency",
    logos: [
      { name: "Know Bee", src: "/owl_carousal/ecyes/know_bee.png" },
      { name: "G Know", src: "/owl_carousal/ecyes/g_know.png" },
      { name: "Fun Fuse", src: "/owl_carousal/ecyes/fun_fuse.png" },
      {
        name: "Chocolate English",
        src: "/owl_carousal/ecyes/chocolate _english.png",
      },
    ],
  },
  {
    category: "Academic Governance",
    logos: [
      { name: "SET", src: "/owl_carousal/ecyes/set.png" },
      { name: "SiT", src: "/owl_carousal/ecyes/sit.png" },
      { name: "EC HUB", src: "/owl_carousal/ecyes/ec_hub.png" },
    ],
  },
  {
    category: "Aesthetic Education",
    logos: [
      { name: "Smart", src: "/owl_carousal/ecyes/smart.png" },
      { name: "Friday Flower", src: "/owl_carousal/ecyes/friday_flower.png" },
      { name: "Pupa", src: "/owl_carousal/ecyes/pupa.png" },
      { name: "Lollipop", src: "/owl_carousal/ecyes/lollipop.png" },
      { name: "Papilio", src: "/owl_carousal/ecyes/papilio.png" },
    ],
  },
  {
    category: "Performance Benchmarking",
    logos: [
      { name: "Thithli", src: "/owl_carousal/ecyes/thithli.png" },
      {
        name: "EC Book of Record",
        src: "/owl_carousal/ecyes/ec_book_of_record.png",
      },
    ],
  },
  {
    category: "Nature Learning",
    logos: [
      { name: "Eco Go", src: "/owl_carousal/ecyes/eco_go.png" },
      { name: "Flora", src: "/owl_carousal/ecyes/flora.png" },
    ],
  },
  {
    category: "Structured Reinforcement",
    logos: [
      { name: "Super Kid", src: "/owl_carousal/ecyes/super_kid.png" },
      { name: "No. 01", src: "/owl_carousal/ecyes/no_one.png" },
      {
        name: "Little Captain",
        src: "/owl_carousal/ecyes/litte_captain.png",
      },
      { name: "EC Kid", src: "/owl_carousal/ecyes/ec_kid.png" },
    ],
  },
  {
    category: "School Transition",
    logos: [{ name: "First Fly", src: "/owl_carousal/ecyes/first_fly.png" }],
  },
  {
    category: "Socio-Moral Development",
    logos: [
      { name: "Gems", src: "/owl_carousal/ecyes/gems.png" },
      { name: "Ya Bunai", src: "/owl_carousal/ecyes/ya_bunai.png" },
    ],
  },
  {
    category: "Physical Literacy",
    logos: [
      { name: "Kiddy Tick", src: "/owl_carousal/ecyes/kiddy_kick.png" },
      { name: "Monday Bloom", src: "/owl_carousal/ecyes/monday_bloom.png" },
      { name: "Peek a Boo", src: "/owl_carousal/ecyes/peek_a_boo.png" },
    ],
  },
  {
    category: "Parent Partnership",
    logos: [
      { name: "Love Long", src: "/owl_carousal/ecyes/love_long.png" },
      { name: "Moms And Mams", src: "/owl_carousal/ecyes/moms_and_mams.png" },
      { name: "Wow Mom", src: "/owl_carousal/ecyes/wow_mom.png" },
    ],
  },
  {
    category: "Developmental Tracking",
    logos: [
      { name: "Life Log", src: "/owl_carousal/ecyes/life_log.png" },
      { name: "Skill Clinic", src: "/owl_carousal/ecyes/skill_clinic.png" },
      { name: "I Can", src: "/owl_carousal/ecyes/i_can.png" },
    ],
  },
];

const sidePhotos = [
  {
    src: "/ecyes/ecimg01.jpg",
    alt: "EC YES Pre-life School",
  },
  {
    src: "/ecyes/ecimg02.JPG",
    alt: "EC YES Classroom Activity",
  },
  {
    src: "/ecyes/ecimg03.JPG",
    alt: "EC YES Students Learning",
  },
];

function StillLogo({ name, src }: LogoEntry) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="ec_logo_fallback">
        <span>{name}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      decoding="async"
      onError={() => setHasError(true)}
    />
  );
}

function SidePhoto({ src, alt }: { src: string; alt: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="ec_photo_fallback">
        <span>{src}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setHasError(true)}
    />
  );
}

export default function EcYesMarqueeCarousal() {
  return (
    <div className="ec_yes_showcase_section">
      <div className="ec_yes_categories_col">
        {ecYesCategories.map((group) => (
          <div key={group.category} className="ec_category_group">
            <div className="ec_category_header">
              <h3>{group.category}</h3>
            </div>

            <div className="ec_logos_row">
              {group.logos.map((logo) => (
                <div key={logo.src} className="ec_logo_item">
                  <StillLogo name={logo.name} src={logo.src} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="ec_yes_photos_col">
        {sidePhotos.map((photo) => (
          <div key={photo.src} className="ec_side_photo">
            <SidePhoto src={photo.src} alt={photo.alt} />
          </div>
        ))}
      </div>
    </div>
  );
}
