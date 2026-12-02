export const categories = ["All", "Product", "Commerce", "Experiment", "Open Source"] as const;
type Category = Exclude<(typeof categories)[number], "All">;
export type Project = {
  slug: string; name: string; tagline: string; description: string; year: string;
  role: string; stack: string; screenshot?: { src: string; alt: string; width: number; height: number }; categories: Category[]; sections: { title: string; text: string }[];
  website?: string;
  demo?: string;
  source?: string;
};

export const projects: Project[] = [
  {
    slug: "seatlock", name: "SeatLock", tagline: "Booking without double-booking.",
    demo: "https://seatlock-school.onrender.com/react/",
    source: "https://github.com/Shadow-rage/SeatLock",
    description: "An event-ticketing case study about keeping seat reservations consistent when two people try to book the same seat.",
    year: "To confirm", role: "To confirm", stack: "React · Vite · Express · PostgreSQL",
    categories: ["Product"], sections: [
      { title: "The problem", text: "Two requests can both see a seat as available before either records a booking. The booking flow has to resolve that race before it can confirm the seat." },
      { title: "The architecture", text: "In the reference design, the client sends a booking request to the API. The API uses a PostgreSQL transaction and a row-level lock to coordinate requests for the same seat." },
      { title: "The interface", text: "The reference shows three core screens: browse events, select a seat, and see the booking confirmation." },
      { title: "What went wrong", text: "A separate availability check and write leave a gap for competing requests. This is the failure mode illustrated in the reference. The project’s incident history is to confirm." },
      { title: "The solution", text: "Lock the seat row, check whether the seat is still available, then write and commit the booking in the same transaction. A second request waits for the lock and checks availability again before it can proceed." },
      { title: "Testing", text: "Suggested test: send two simultaneous requests for the same seat. Expect one confirmation and one conflict, then verify that the database contains one booking." },
      { title: "Lessons", text: "Keep the lock and availability check in the same transaction. Test the conflict path alongside a successful reservation." },
    ],
  },
  {
    slug: "in-my-muse", name: "In My Muse", tagline: "Commerce with a point of view.",
    website: "https://inmymuse.com/",
    description: "A custom e-commerce engineering case study framed as a creative archive for art, design, and experimental goods.",
    year: "To confirm", role: "To confirm", stack: "To confirm", categories: ["Commerce"], sections: [
      { title: "The brief", text: "Bring editorial browsing and a shop together in one experience. The reference pairs an archive-led homepage with a product detail view." },
      { title: "Engineering scope", text: "The reference shows a catalog and a product action. Add the confirmed storefront stack, checkout integration, and implementation details here." },
      { title: "Reflection", text: "Project outcomes and lessons to confirm." },
    ],
  },
  {
    slug: "sylva", name: "Sylva", tagline: "A small world shaped by habits.",
    source: "https://github.com/Shadow-rage/Sylva-SwiftUI",
    description: "A SwiftUI prototype where habits change a virtual ecosystem. Workouts grow trees, hydration creates rivers, and reading builds libraries.",
    year: "2026 – Present", role: "Developer", stack: "SwiftUI", categories: ["Product", "Experiment"], sections: [
      { title: "The idea", text: "Make habits tangible by giving each activity a visible effect in a virtual ecosystem." },
      { title: "The prototype", text: "Streaks drive progression, while decay can trigger changes such as droughts and shifts in weather. SwiftUI renders the ecosystem as state changes." },
      { title: "What’s next", text: "Expanded habit tracking and persistence are planned as the prototype develops." },
    ],
  },
  {
    slug: "kalaanova", name: "KalaaNova", tagline: "A live auction space for art.",
    description: "A single-page marketplace for bidding on antiques, paintings, and sculptures, with live bid state and seller registration.",
    year: "2025–2026", role: "Developer", stack: "React · JavaScript · HTML · CSS", categories: ["Commerce", "Product"], sections: [
      { title: "The challenge", text: "Give multiple bidders a clear view of auction state as offers come in." },
      { title: "The implementation", text: "The marketplace validates bids and updates live state as users submit offers. Seller registration supports listings for antiques, paintings, and sculptures." },
      { title: "The interface", text: "Responsive layouts and a contact feature with email handling support the auction experience." },
    ],
  },
  {
    slug: "uconnect", name: "UConnect", tagline: "A campus portal for students and faculty.",
    description: "A university web app that brings classroom announcements, course materials, schedules, and student questions into one place.",
    year: "To confirm", role: "To confirm", stack: "React · Vite · React Router",
    source: "https://github.com/Shadow-rage/UConnect",
    categories: ["Product"], sections: [
      { title: "The idea", text: "Give students and faculty one place to find classroom updates and share course information." },
      { title: "Student view", text: "Students can review announcements, courses, and schedules, and ask questions in the discussion area." },
      { title: "Faculty view", text: "Faculty can manage classes, post announcements, share materials, and respond to student questions." },
    ],
  },
];
