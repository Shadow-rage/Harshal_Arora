import type { Metadata } from "next";
import { ExperimentArchive } from "@/components/archives";
import { BrushLabel, HandDrawnUnderline } from "@/components/marks";
import Image from "next/image";
import { publicUrl } from "@/lib/public-url";

export const metadata: Metadata = { title: "Notes and experiments" };

export default function Notes() {
  return <>
    <section className="notes-intro">
      <div><BrushLabel>Notes / Experiments</BrushLabel>
        <h1>A working archive<br />of notes, experiments<br />and <HandDrawnUnderline red>half-formed ideas.</HandDrawnUnderline></h1>
        <p>A collection of drafts, visual studies, code experiments, and things to revisit.</p>
      </div>
      <div className="sketchbook" aria-hidden="true"><div><Image src={publicUrl("/projects/sylva/landscape.svg")} alt="" width={720} height={380} unoptimized /><div className="sketch-wire"/></div><div><span>Ideas / Experiments</span><ul><li>Generative tools</li><li>Edit workflow</li><li>UI patterns</li><li>Game prototype</li><li>Short film</li></ul></div></div>
    </section>
    <ExperimentArchive />
  </>;
}