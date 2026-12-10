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
];
