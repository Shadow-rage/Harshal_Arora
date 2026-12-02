import type { ReactNode } from "react";

export function BrushLabel({ children }: { children: ReactNode }) {
  return <span className="brush-label">{children}</span>;
}

export function HandDrawnUnderline({ children, red = false }: { children: ReactNode; red?: boolean }) {
  return <span className={red ? "underlined red" : "underlined"}>{children}<svg viewBox="0 0 280 18" preserveAspectRatio="none" aria-hidden="true"><path d="M3 13Q115 1 271 7M29 15Q159 3 278 11" /></svg></span>;
}

export function Circled({ children }: { children: ReactNode }) {
  return <span className="circled">{children}<svg viewBox="0 0 260 120" preserveAspectRatio="none" aria-hidden="true"><path d="M238 25C184-18 56 0 16 47S51 119 137 115 274 84 253 42C245 28 230 19 210 13" /></svg></span>;
}

export function AnnotationArrow() {
  return <svg className="annotation-arrow" viewBox="0 0 75 30" aria-hidden="true"><path d="M2 23Q46 32 70 7M56 8l14-1-3 13" /></svg>;
}

export function PaperNote({ children }: { children: ReactNode }) {
  return <aside className="paper-note">{children}</aside>;
}

const doodles = {
  chess: "M12 57h40l-3-8H16zm9-10V37l12-8-15 3-3-8L30 12l2-8 6 7 7-3 5 10 5 9-6 19M35 15l2 2M12 63h40",
  film: "M11 30h33v23H11zm33 7 15-8v26l-15-8M20 53l-9 10m24-10 9 10M19 15a9 9 0 1 0 0 .1m20-.1a9 9 0 1 0 0 .1",
  game: "M20 22h24q8 0 11 10l6 16q3 16-12 7l-8-8H23l-8 8Q0 64 3 48l6-16q3-10 11-10zm-3 9v12m-6-6h12m21-3h1m7 5h1",
  growth: "M8 56h46M11 53V43h7v10m6 0V37h7v16m6 0V28h7v25m5 0V19h7v34M7 33l46-24m-11 1 12-2-3 11",
};

export function Doodle({ kind }: { kind: keyof typeof doodles }) {
  return <svg className="doodle" viewBox="0 0 65 65" aria-hidden="true"><path d={doodles[kind]} /></svg>;
}

export function RouteSketch() {
  return <svg className="route-sketch" viewBox="0 0 350 105" aria-hidden="true">
    <path d="m11 59 14-8 6-13 21-6 7-13 10 16 16 7 10 19-8 17-14 8-18-5-12-9-25 2zM260 12l20-5 7 8 16 5 4 15 21 8 10-8 7 6-17 16-19-4-11 17-14 25-7-6-6-29-10-13-12-4 6-15z" />
    <path className="route-dash" d="M80 73Q165 4 280 61" />
    <circle cx="80" cy="73" r="4"/><circle cx="280" cy="61" r="4"/>
  </svg>;
}