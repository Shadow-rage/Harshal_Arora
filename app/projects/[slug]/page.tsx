import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectArt } from "@/components/project-art";
import { BrushLabel, HandDrawnUnderline } from "@/components/marks";
import { ProjectMetadata, ProjectNavigation } from "@/components/project-list";
import { SeatLockStudy } from "@/components/seatlock-study";
import { ProjectDemo, ProjectLinks } from "@/components/project-demo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  return project ? { title: project.name, description: project.description } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();

  return <article className={"case-study case-" + slug}>
    <div className="case-hero">
      <div><BrushLabel>Case study</BrushLabel>
        <h1><HandDrawnUnderline>{project.name}</HandDrawnUnderline></h1>
        <p className="case-tagline">{project.tagline}</p>
        {slug !== "seatlock" && <p>{project.description}</p>}
        <ProjectLinks project={project} />
      </div>
      <ProjectArt project={project} priority={slug === "seatlock"} />
    </div>
    <ProjectMetadata project={project} showName />
    <ProjectDemo project={project} />
    {slug === "seatlock" ? <SeatLockStudy sections={project.sections} /> :
      <div className="other-study">{project.sections.map(section => <section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}</div>}
    <ProjectNavigation slug={slug} />
  </article>;
}
