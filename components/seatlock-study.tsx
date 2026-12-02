import { bookingExample, bookingFlow, concurrencySteps } from "@/data/seatlock";
import { projects } from "@/data/projects";
import { BrowserMockup } from "./project-art";

export function ArchitectureDiagram() {
  return <figure className="architecture">
    <figcaption>Concurrency design</figcaption>
    <ol className="arch-flow">
      {["Client|Next.js", "API server|Node.js", "PostgreSQL|Transactions + row locks"].map((item, index) => {
        const [name, detail] = item.split("|");
        return <li key={name}><div><strong>{name}</strong><small>{detail}</small></div>
          {index < 2 && <svg viewBox="0 0 56 20" aria-hidden="true"><path d="M2 10h50m-9-7 9 7-9 7" /></svg>}
        </li>;
      })}
    </ol>
    <ol className="transaction-steps">{concurrencySteps.map(step => <li key={step}>{step}</li>)}</ol>
  </figure>;
}

function BookingFlow() {
  const paths = ["M10 20h23v19H10zm0 18 11-11 5 6 6-9m8-4h23m-23 7h23m-23 7h16", "M15 20h10v8H15zm17 0h10v8H32zm17 0h10v8H49zM15 33h10v8H15zm17 0h10v8H32zm17 0h10v8H49z", "M14 20h47m-47 8h35m-35 7h24m-16 9h33v6H22z", "M29 30l6 6 12-13m6 7a16 16 0 1 1-32 0 16 16 0 0 1 32 0M18 50h38"];
  return <figure className="flow"><figcaption>User flow / from event to confirmed seat</figcaption>
    <ol>{bookingFlow.map((step, index) => <li key={step}>
      <svg viewBox="0 0 74 57" aria-hidden="true"><rect x="1" y="1" width="72" height="55" rx="5"/><path d="M1 11h72M7 6h2m3 0h2m3 0h2"/><path className="blue-stroke" d={paths[index]} /></svg>
      <span>{index + 1}. {step}</span>
    </li>)}</ol>
  </figure>;
}

function CodeExcerpt({ title, code }: { title: string; code: string }) {
  const sql = /(--[^\n]*|\b(?:BEGIN|SELECT|FROM|WHERE|FOR UPDATE|INSERT INTO|VALUES|COMMIT)\b|\$\d+)/g;
  return <figure className="code-excerpt"><figcaption>{title}</figcaption>
    <pre tabIndex={0} aria-label={title}><code>{code.split(sql).map((part, index) => index % 2 ?
      <span key={index} className={part.startsWith("--") ? "sql-comment" : "sql-keyword"}>{part}</span> : part)}</code></pre>
  </figure>;
}

function InterfaceWalkthrough() {
  return <div className="walkthrough" aria-label="Illustrative booking screens">
    <BrowserMockup name="SeatLock"><div><strong>Events</strong><p>City Orchestra</p><p>Spring Play</p></div></BrowserMockup>
    <BrowserMockup name="SeatLock"><div><strong>Choose a seat</strong><div className="mini-seats" aria-hidden="true">{Array.from({length: 24}, (_, index) => <i key={index} />)}</div><p className="mini-button">Confirm booking</p></div></BrowserMockup>
    <BrowserMockup name="SeatLock"><div><span className="confirmation" aria-hidden="true">✓</span><strong>Booking confirmed</strong><p>Seat A–C7</p></div></BrowserMockup>
  </div>;
}

export function SeatLockStudy({ sections }: { sections: (typeof projects)[number]["sections"] }) {
  const [problem, architecture, ui, failure, ...reflection] = sections;
  return <div className="seat-study">
    <section className="study-band"><div><h2>{problem.title}</h2><p>{problem.text}</p></div><BookingFlow /></section>
    <section className="study-band"><div><h2>{architecture.title}</h2><p>{architecture.text}</p></div><ArchitectureDiagram /></section>
    <section className="code-section"><h2>Selected code excerpts</h2><p>Illustrative SQL for the reference architecture.</p>
      <div className="code-grid">{bookingExample.map(([title, code]) => <CodeExcerpt key={title} title={title} code={code} />)}</div>
    </section>
    <section className="study-band interface-band">
      <div><h2>{ui.title}</h2><p>{ui.text}</p></div><InterfaceWalkthrough />
      <aside className="paper-note"><h2>{failure.title}</h2><p>{failure.text}</p></aside>
    </section>
    <div className="reflection">{reflection.map(section => <section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}</div>
  </div>;
}