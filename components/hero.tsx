import { profile } from "@/data/profile";
import { Circled, Doodle, HandDrawnUnderline, PaperNote } from "./marks";

export function Hero() {
  return <section className="home-hero">
    <h1>I’m <HandDrawnUnderline>{profile.firstName}.</HandDrawnUnderline><br />I build useful<br />things for the <Circled>web.</Circled></h1>
    <p className="hero-location">{profile.location}</p>
    <PaperNote>Computer science<br />student / developer /<br /><HandDrawnUnderline red>compulsive maker</HandDrawnUnderline></PaperNote>
    <div className="hero-bottom"><p>{profile.intro}</p><p className="status"><HandDrawnUnderline red>{profile.availability}</HandDrawnUnderline></p></div>
    <div className="chess-note" aria-hidden="true"><span>Chess<br />(still learning) ↗</span><div className="checker"/><Doodle kind="chess" /></div>
  </section>;
}