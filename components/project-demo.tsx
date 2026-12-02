import type { Project } from "@/data/projects";

export function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { href: project.website, label: `Visit ${project.name}` },
    { href: project.demo, label: "Open live demo" },
    { href: project.source, label: "View source" },
  ].filter(link => link.href);

  if (!links.length) return null;

  return <ul className="project-links">
    {links.map(link => <li key={link.href}>
      <a className="editorial-link" href={link.href}>{link.label}</a>
    </li>)}
  </ul>;
}

export function ProjectDemo({ project }: { project: Project }) {
  if (!project.demo) return null;

  return <section className="project-demo" aria-labelledby="project-demo-heading">
    <h2 id="project-demo-heading">Try {project.name}</h2>
    <p>Use the interactive demo below or <a href={project.demo}>open it on its own page</a>.</p>
    <iframe
      src={project.demo}
      title={`${project.name} interactive demo`}
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  </section>;
}
