import Link from "next/link";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { MobileNavigation, NavLinks } from "./nav-links";

export const navigation = [
  { label: "Work", href: "/work" }, { label: "About", href: "/about" },
  { label: "Notes", href: "/notes" }, { label: "Contact", href: "/contact" },
  socials[3],
];

export function Navigation() {
  return <header className="site-header wrap">
    <Link className="wordmark" href="/" aria-label={profile.name + " home"}>{profile.wordmark}</Link>
    <span className="header-rule" aria-hidden="true" />
    <nav className="desktop-nav" aria-label="Main navigation"><NavLinks items={navigation} /></nav>
    <MobileNavigation items={navigation} />
  </header>;
}

export function ContactLinks() {
  return <ul className="contact-links">{socials.map(item => <li key={item.label}><a href={item.href}>{item.display ?? item.label}</a></li>)}</ul>;
}

export function ContactFooter() {
  return <footer className="wrap site-footer">
    <Link href="/contact" className="footer-line">More to build, more to <em>learn.</em></Link>
    <ContactLinks />
  </footer>;
}