"use client";

import Image from "next/image";
import { publicUrl } from "@/lib/public-url";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { categories, projects } from "@/data/projects";
import { notes } from "@/data/notes";
import { ProjectRow } from "./project-list";

function NoteArt({ art }: { art: string }) {
  if (art === "sketch" || art === "landscape") return <Image src={publicUrl(art === "sketch" ? "/projects/kalaanova/study.svg" : "/projects/sylva/landscape.svg")} alt="" width={740} height={330} unoptimized />;
  if (art === "code") return <pre aria-hidden="true" className="archive-code">{"const pieces = layout.map(align);\nconst study = compose(pieces);\nrender(study);"}</pre>;
  if (art === "video") return <div aria-hidden="true" className="timeline-art"><span>0:00　　0:15　　0:30　　0:45</span><i/><i/><i/></div>;
  if (art === "game") return <svg className="archive-drawing" viewBox="0 0 240 66" aria-hidden="true"><path d="M0 63h240M15 55h32v-6h15v6h54v-9h35v10h27v-5h40v5M188 51V16h29l-8 7h-21M96 47V30h12v17m-15 3 8-7 11 9M45 27h24l9-9h23" /></svg>;
  return <svg className="archive-drawing" viewBox="0 0 240 66" aria-hidden="true"><path d="M12 7h215v53H12zM23 18h68v30H23zm0 0 68 30m0-30L23 48m94-26h82m-82 9h69m-69 9h50m-50 9h23" /></svg>;
}

export function ExperimentArchive({ compact = false }: { compact?: boolean }) {
  const [year, setYear] = useState("All years");
  const years = ["All years", ...Array.from(new Set(notes.flatMap(note => note.date ? [note.date.slice(0, 4)] : []))).sort().reverse(), "Undated"];
  const entries = notes.filter(note => year === "All years" || (year === "Undated" ? !note.date : note.date.startsWith(year)));
  return <section className={compact ? "experiment-archive compact" : "experiment-archive"} aria-label="Experiments archive">
    {compact ? <h2>Small experiments / notes from the lab.</h2> : <div className="year-filter"><label htmlFor="year">Year</label><select id="year" value={year} onChange={event => setYear(event.target.value)}>{years.map(item => <option key={item}>{item}</option>)}</select><span role="status">{entries.length} entries</span></div>}
    <div className="notes-layout">
      {(compact ? entries.slice(0, 4) : entries).map(note => <article className={"note-entry note-" + note.art} key={note.id} id={note.id}>
        <NoteArt art={note.art} />
        <div className="note-type">{note.date ? <time dateTime={note.date}>{note.date}</time> : <span>Date to confirm</span>} <span> / {note.type}</span></div>
        {compact ? <h3><Link href={"/notes#" + note.id}>{note.title}</Link></h3> : <h2>{note.title}</h2>}
        <p>{note.text}</p>
      </article>)}
    </div>
  </section>;
}

export function WorkArchive() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const reduce = useReducedMotion();
  const matches = projects.filter(project => category === "All" || project.categories.some(item => item === category));
  return <section aria-label="Project archive">
    <div className="filters"><span>Filter</span><div role="group" aria-label="Project category">
      {categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
    </div><span className="filter-count" role="status">{matches.length} {matches.length === 1 ? "project" : "projects"}</span></div>
    <AnimatePresence initial={false} mode="wait">
      <motion.div key={category} initial={reduce ? false : { opacity: 0.72 }} animate={{ opacity: 1 }} transition={{ duration: reduce ? 0 : .18 }}>
        <h2 className="sr-only">{category === "All" ? "All projects" : category + " projects"}</h2>
        {matches.length ? matches.map(project => <ProjectRow key={project.slug} project={project} />) : <p className="empty">No projects in this category yet.</p>}
      </motion.div>
    </AnimatePresence>
    {(category === "All" || category === "Experiment") && <ExperimentArchive compact />}
  </section>;
}