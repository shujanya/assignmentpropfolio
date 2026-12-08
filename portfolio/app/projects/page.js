import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";
export const metadata = { title: "Projects" };
export default function Projects() {
  return (
    <>
      <PageHeader title="Projects" intro="Things I've built, with code and live demos." />
      <div className="grid">{projects.map((p) => <ProjectCard key={p.title} {...p} />)}</div>
    </>
  );
}
