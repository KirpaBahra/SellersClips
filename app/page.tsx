import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import DashboardHeader from "../components/DashboardHeader";
import UploadButton from "../components/UploadButton";
import ProjectCard from "../components/ProjectCard";

export default function Home() {
  return (
    <main className="flex min-h-screen bg-zinc-900">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Topbar />

        <section className="p-10">

          <DashboardHeader />

          <div className="mt-8">
            <UploadButton />
          </div>

          <h2 className="text-white text-2xl font-semibold mt-12 mb-6">
            Recent Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            <ProjectCard />
            <ProjectCard />
            <ProjectCard />

          </div>

        </section>

      </div>

    </main>
  );
}