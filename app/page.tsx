import Link from "next/link";
import { Hero } from "@/components/hero";
import { BrushLabel } from "@/components/marks";
import { ProjectRow } from "@/components/project-list";
import { projects } from "@/data/projects";

export default function Home() {
  return <>
    <Hero />
    <section aria-labelledby="selected" className="selected">
      <div className="section-line"><h2 id="selected"><BrushLabel>Selected work</BrushLabel></h2></div>
      {projects.map(project => <ProjectRow key={project.slug} project={project} home />)}
      <Link href="/work" className="editorial-link archive-link">Explore all work and experiments <span aria-hidden="true">↗</span></Link>
    </section>
  </>;
}