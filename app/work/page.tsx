import type { Metadata } from "next";
import { WorkArchive } from "@/components/archives";
import { Circled, HandDrawnUnderline, PaperNote } from "@/components/marks";

export const metadata: Metadata = { title: "Selected work" };

export default function Work() {
  return <>
    <section className="work-intro">
      <h1>Selected work /<br />built, <HandDrawnUnderline>broken,</HandDrawnUnderline> <Circled>learned.</Circled></h1>
      <PaperNote>From concept → build<br />→ ship → <HandDrawnUnderline red>learn.</HandDrawnUnderline></PaperNote>
      <div className="hero-bottom"><p>A selection of projects where ideas met real constraints and left something worth keeping.</p><p className="status">Product work, experiments, and in-between.</p></div>
    </section>
    <WorkArchive />
  </>;
}