import type { Metadata } from "next";
import Image from "next/image";
import { publicUrl } from "@/lib/public-url";
import { BrushLabel, HandDrawnUnderline } from "@/components/marks";
import { ContactLinks } from "@/components/navigation";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return <section className="contact-page">
    <BrushLabel>Contact</BrushLabel>
    <div className="contact-layout">
      <h1>Currently looking for<br />the next <em>difficult<br /><HandDrawnUnderline>problem.</HandDrawnUnderline></em></h1>
      <div><h2>Say hello.</h2><ContactLinks /></div>
    </div>
    <Image className="contact-landscape" src={publicUrl("/projects/sylva/landscape.svg")} width={720} height={380} alt="" unoptimized />
  </section>;
}