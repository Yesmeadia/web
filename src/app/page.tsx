import HomeBanner from "@/components/layout/HomeBanner";
import LatestUpdates from "@/components/layout/LatestUpdates";
import StatCard from "@/components/ui/StatCard";
import MissionVision from "@/components/layout/MissionVision";
import FoundersMessage from "@/components/layout/FoundersMessage";
import ExploreTeam from "@/components/layout/ExploreTeam";
import InstituteType from "@/components/layout/InstituteType";

export default async function Home() {
  return (
    <main className="home_page">
      <HomeBanner />
      <LatestUpdates />

      <div className="wrapper_section">
        <div className="mission_vision_section visible">
          <div className="count_section">
            <div className="stat_card">
              <StatCard
                icon="/icons/student.svg"
                count={17000}
                label="Students"
                showPlus={true}
              />
              <StatCard
                icon="/icons/building.svg"
                count={60}
                label="Institutions"
                showPlus={false}
              />
              <StatCard
                icon="/icons/location.svg"
                iconSize={58}
                count={9}
                label="States"
                showPlus={false}
              />
            </div>
          </div>

          <MissionVision />
        </div>
      </div>

      <FoundersMessage />
      <InstituteType />
      <ExploreTeam />
    </main>
  );
}

// import { fetchPosts } from "../../lib/api";

// export default async function Home() {
//   const posts = await fetchPosts();

//   return (
//     <main className="container mx-auto py-10">
//       <h1 className="text-3xl font-bold">Latest Posts</h1>
//       <ul className="mt-6 space-y-4">
//         {posts.map((post: any) => (
//           <li key={post.id} className="p-4 bg-gray-100 rounded-lg shadow">
//             {post.title}
//           </li>
//         ))}
//       </ul>
//     </main>
//   );
// }
