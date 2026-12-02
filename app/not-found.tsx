import Link from "next/link";
import { BrushLabel, HandDrawnUnderline } from "@/components/marks";

export default function NotFound() {
  return <section className="missing"><BrushLabel>404</BrushLabel>
    <h1>That page is <HandDrawnUnderline>missing.</HandDrawnUnderline></h1>
    <p>Explore the project archive or return to the homepage.</p>
    <div className="flex flex-wrap gap-8"><Link className="editorial-link" href="/">Back home</Link><Link className="editorial-link" href="/work">Selected work</Link></div>
  </section>;
}