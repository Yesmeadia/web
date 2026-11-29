import Image from "next/image";
import "./GppClubs.scss";

interface ClubItem {
  name: string;
  logo: string;
  items: string[];
}

const clubs: ClubItem[] = [
  {
    name: "Anglorium",
    logo: "/owl_carousal/logos/anglorium.png",
    items: [
      "Teachers trainings",
      "Students trainings",
      "Anglo awards",
      "Chocolate english",
      "English camps",
      "English campaigns",
    ],
  },
  {
    name: "Sensorium",
    logo: "/owl_carousal/logos/sensorium.png",
    items: [
      "Field visits",
      "Face to face",
      "Seminars",
      "Magazines",
      "Campus upto date",
      "YES FM",
    ],
  },
  {
    name: "FILLAH",
    logo: "/owl_carousal/logos/fillah.png",
    items: [
      "Habit installation",
      "Yaseer publication",
      "Quran campaign",
      "Milad campaign",
      "Commemorations & day observations",
      "Madrasa diary",
      "Arabic language promotion",
    ],
  },
  {
    name: "Technorium",
    logo: "/owl_carousal/logos/technorium.png",
    items: [
      "Brain drill - Reasoning",
      "Science exhibitions",
      "Techno camps",
      "Debates",
      "Skill trainings",
      "Life hacks practices",
      "Introducing AI and Robotics",
    ],
  },
  {
    name: "Victorium",
    logo: "/owl_carousal/logos/victorium.png",
    items: [
      "School level coaching",
      "Sports camps",
      "Annual sports days in yes schools",
      "Participation in district, state level",
      "Championships",
      "Freedom campaign",
      "Republic campaign",
    ],
  },
  {
    name: "Mathrubhasha",
    logo: "/owl_carousal/logos/mathrubhasha.png",
    items: [
      "Urdu",
      "Hindi",
      "Kannada",
      "Bangla",
      "Telugu",
      "Malayalam",
    ],
  },
];

export default function GppClubs() {
  return (
    <div className="gpp_clubs_section">
      <div className="gpp_clubs_grid">
        {clubs.map((club) => (
          <div key={club.name} className="gpp_club_item">
            <div className="gpp_club_logo">
              <Image
                src={club.logo}
                alt={club.name}
                width={220}
                height={80}
              />
            </div>

            <ul className="gpp_club_list">
              {club.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
