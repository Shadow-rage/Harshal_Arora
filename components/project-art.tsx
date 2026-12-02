import Image from "next/image";
import { publicUrl } from "@/lib/public-url";
import type { ReactNode } from "react";
import type { Project } from "@/data/projects";
import { AnnotationArrow } from "./marks";

export function BrowserMockup({ children, name }: { children: ReactNode; name: string }) {
  return <div className="browser">
    <div className="browser-bar"><i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" /><span>{name} / preview</span></div>
    {children}
  </div>;
}

export function MobileMockup({ children }: { children: ReactNode }) {
  return <div className="phone"><span className="phone-camera" aria-hidden="true" />{children}</div>;
}

export function ProjectArt({ project, priority = false }: { project: Project; priority?: boolean }) {
  const { slug, screenshot } = project;
  if (screenshot) return <figure className="project-art real-project-art">
    <Image src={publicUrl(screenshot.src)} alt={screenshot.alt} width={screenshot.width} height={screenshot.height} sizes="(max-width: 650px) 94vw, 60vw" preload={priority} />
    <figcaption>{project.name} interface</figcaption>
  </figure>;

  if (slug === "uconnect") return null;
  if (slug === "seatlock") return <figure className="project-art seat-art">
    <div className="paint" aria-hidden="true" />
    <BrowserMockup name="seatlock.dev">
      <div className="ticket-screen">
        <Image src={publicUrl("/projects/seatlock/theatre.svg")} alt="" fill unoptimized preload={priority} />
        <div className="ticket-copy"><strong>SeatLock</strong><span className="ticket-nav" aria-hidden="true">Events &nbsp;&nbsp; My Bookings</span>
          <p>Book tickets<br />without the chaos.</p><span className="ticket-description">An event booking interface for finding and reserving a seat.</span>
          <span className="ticket-button">Book an Event</span>
        </div>
      </div>
    </BrowserMockup>
    <figcaption>Illustrative interface</figcaption>
  </figure>;

  if (slug === "in-my-muse") return <figure className="project-art muse-art">
    <div className="paint" aria-hidden="true" />
    <Image className="muse-photo" src={publicUrl("/projects/in-my-muse/botanical.svg")} width={560} height={380} alt="A monochrome botanical engraving" unoptimized />
    <div className="muse-screen"><BrowserMockup name="In My Muse">
      <div className="muse-copy"><small>In My Muse</small><p>A creative<br />archive.</p><Image src={publicUrl("/projects/in-my-muse/botanical.svg")} alt="" width={560} height={380} unoptimized /></div>
    </BrowserMockup></div>
    <span className="visual-note" aria-hidden="true">art × commerce × web <AnnotationArrow /></span>
    <figcaption>Illustrative storefront</figcaption>
  </figure>;

  if (slug === "sylva") return <figure className="project-art sylva-art">
    <Image className="landscape" src={publicUrl("/projects/sylva/landscape.svg")} width={720} height={380} alt="Layered blue mountains and a pine forest" unoptimized />
    <MobileMockup><Image src={publicUrl("/projects/sylva/landscape.svg")} alt="" fill unoptimized /><span>Sylva</span><strong>My ecosystem</strong><small>Habit tracker</small></MobileMockup>
    <span className="visual-note" aria-hidden="true">one habit at a time</span>
    <figcaption>Illustrative mobile screen</figcaption>
  </figure>;

  return <figure className="project-art kalaa-art">
    <Image className="generative" src={publicUrl("/projects/kalaanova/study.svg")} width={740} height={330} alt="Generative study of intersecting cobalt lines" unoptimized />
    <div className="auction-sheet"><small>KalaaNova / auction</small><p>Art in<br />motion.</p></div>
    <figcaption>Generative art study</figcaption>
  </figure>;
}
