import type { Metadata } from "next";
import AchievementsClient from "./AchievementsClient";
import "./achievements.scss";

export const metadata: Metadata = {
  title: "Achievements | YES India Foundation",
  description:
    "Explore student achievements and competitive examination milestones at YES India Foundation.",
  openGraph: {
    title: "Achievements | YES India Foundation",
    description:
      "Explore student achievements and competitive examination milestones at YES India Foundation.",
    url: "/achievements",
    siteName: "YES INDIA FOUNDATION",
    images: [
      {
        url: "/logo.png",
        alt: "YES INDIA FOUNDATION Achievements",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Achievements | YES India Foundation",
    description:
      "Explore student achievements and competitive examination milestones at YES India Foundation.",
    images: ["/logo.png"],
  },
};

export default function AchievementsPage() {
  return (
    <>
      <section className="achievements_banner_container">
        <div className="waves">
          {[1, 2, 3, 4, 5].map((line) => (
            <svg
              key={line}
              className={`wave_line line${line}`}
              viewBox="0 0 1441 538"
              fill="none"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M147.779 87.8706C300.314 51.7182 452.224 7.0047 610.41 30.4613C689.498 42.1888 770.151 70.9571 850.535 97.57C930.944 124.191 1011.09 148.659 1089.26 151.86C1245.6 158.264 1394.15 79.5992 1468.5 40.2236L1542.83 0.855829L1543.5 0.499615L1581.24 410.459L1505.95 415.62L1505.85 414.624L1580.15 409.532L1542.64 2.09474L1468.98 41.1072C1394.67 80.4674 1245.89 159.274 1089.24 152.858C1010.91 149.65 930.64 125.135 850.239 98.516C769.813 71.8891 689.263 43.1598 610.284 31.4485C452.338 8.02749 300.656 52.6692 148.032 88.8426C-4.56184 125.009 -157.938 152.659 -234.619 166.483L-310.861 180.228L-278.027 536.895L-204.919 531.884L-204.827 532.88L-278.933 537.959L-311.941 179.404L-311.501 179.325L-234.819 165.501C-158.137 151.677 -4.78582 124.03 147.779 87.8706Z" />
            </svg>
          ))}
        </div>

        <div className="banner_content">
          <h1>
            Our <span>Achievements</span>
          </h1>
          <p>
            Honoring the dedication, academic excellence, and national-level
            success of YES India students.
          </p>
        </div>
      </section>

      <AchievementsClient />
    </>
  );
}
