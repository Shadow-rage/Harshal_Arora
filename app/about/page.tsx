import type { Metadata } from "next";
import Image from "next/image";
import { publicUrl } from "@/lib/public-url";
import { BrushLabel, Doodle, HandDrawnUnderline, RouteSketch } from "@/components/marks";
import { education } from "@/data/education";
import { profile } from "@/data/profile";

export const metadata: Metadata = { title: "About" };
const doodles = ["growth", "film", "chess", "game"] as const;

function EducationTimeline() {
  return <section aria-labelledby="education"><h2 id="education"><HandDrawnUnderline red>Education</HandDrawnUnderline></h2>
    <ol className="education">{education.map(item => <li key={item.school}><small>{item.date}</small><h3>{item.school}</h3><p>{item.degree}<br />{item.place}</p></li>)}</ol>
  </section>;
}

export default function About() {
  return <>
    <section className="about-layout">
      <div><BrushLabel>About</BrushLabel>
        <h1>Code is only one<br />of the things<br /><HandDrawnUnderline>I make.</HandDrawnUnderline></h1>
        <p>{profile.about}</p>
      </div>
      <figure className="portrait"><Image src={publicUrl("/portrait-placeholder.svg")} alt="Illustrated silhouette standing in for Harshal’s portrait" width={360} height={460} unoptimized /><figcaption>Portrait placeholder</figcaption></figure>
      <div className="about-side"><p className="hand">{profile.location}</p><RouteSketch /><EducationTimeline /></div>
    </section>
    <section className="interests"><h2><HandDrawnUnderline red>Interests</HandDrawnUnderline></h2>
      {profile.interests.map(([name, description], index) => <div key={name}><Doodle kind={doodles[index]} /><h3>{name}</h3><p>{description}</p></div>)}
    </section>
  </>;
}