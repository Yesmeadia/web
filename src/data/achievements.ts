export interface AchievementPoster {
  id: string;
  name: string;
  achievement: string;
  schoolName: string;
  imageUrl: string;
  alt: string;
}

export const R2_BASE_URL = "https://images.cyberduce.com";

export const achievementPosters: AchievementPoster[] = [
  {
    id: "ies",
    name: "Bizma Aslam",
    achievement: "Indian Economic Service (IES) Examination",
    schoolName: "YES RUIHSS Poonch, J&K",
    imageUrl: `${R2_BASE_URL}/posters/ies.jpeg`,
    alt: "Bizma Aslam - Indian Economic Service (IES) Examination Achievement Poster",
  },
  {
    id: "neet",
    name: "Mohd Adnan Zahoor Khan",
    achievement: "NEET 2026 Success",
    schoolName: "Yaseen English School, Harni-Mendhar, J&K",
    imageUrl: `${R2_BASE_URL}/posters/neet.jpeg`,
    alt: "Mohd Adnan Zahoor Khan - NEET 2026 Success Achievement Poster",
  },
  {
    id: "air1",
    name: "Zaheer Ahmed Chouhan",
    achievement: "All India Rank 01 — Class XI Entrance Examination 2026 (AMU)",
    schoolName: "Yaseen English School, Arai, J&K",
    imageUrl: `${R2_BASE_URL}/posters/zaheer.jpeg`,
    alt: "Zaheer Ahmed Chouhan - All India Rank 01 in Class XI Entrance Examination 2026 (AMU) Achievement Poster",
  },
];
