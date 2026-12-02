import Link from "next/link";
import { projects } from "@/data/projects";
import { ProjectArt } from "./project-art";
import { HandDrawnUnderline } from "./marks";

export function ProjectMetadata({ project, showName = false }: { project: (typeof projects)[number]; showName?: boolean }) {
  return <dl className={showName ? "metadata metadata-wide" : "metadata"}>
    {showName && <div><dt>Project</dt><dd>{project.name}</dd></div>}
    <div><dt>Role</dt><dd>{project.role}</dd></div>
    <div><dt>Stack</dt><dd>{project.stack}</dd></div>
    <div><dt>Year</dt><dd>{project.year}</dd></div>
  </dl>;
}

export function ProjectRow({ project, home = false }: { project: (typeof projects)[number]; home?: boolean }) {
  return <article className={"project-row row-" + project.slug}>
    <div className="project-summary">
      <h3><HandDrawnUnderline red>{project.name}</HandDrawnUnderline></h3>
      <p className="project-tagline">{project.tagline}</p>
      <p className="project-description">{project.description}</p>
      {!home && <ProjectMetadata project={project} />}
      <Link className="editorial-link" href={"/projects/" + project.slug}>View project<span className="sr-only"> {project.name}</span> <span aria-hidden="true">↗</span></Link>
    </div>
    <ProjectArt project={project} priority={home && project.slug === "seatlock"} />
  </article>;
}

export function ProjectNavigation({ slug }: { slug: string }) {
  const next = projects[(projects.findIndex(project => project.slug === slug) + 1) % projects.length];
  return <nav className="project-next" aria-label="Next project">
    <Link href={"/projects/" + next.slug}>Next project <em>{next.name}</em> <span aria-hidden="true">↗</span></Link>
    <p>{next.tagline}</p>
  </nav>;
}