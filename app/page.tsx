"use client";

import { useMemo, useState } from "react";

type Severity = "Watch" | "Serious" | "Accident";
type Status = "Preliminary" | "Under investigation" | "Final or closed";

type Incident = {
  id: number;
  date: string;
  aircraft: string;
  operator: string;
  location: string;
  summary: string;
  severity: Severity;
  status: Status;
  source: string;
  sourceUrl: string;
  details: string[];
};

const incidents: Incident[] = [
  {
    id: 1,
    date: "2026-07-10",
    aircraft: "Boeing 737 NG",
    operator: "Ryanair group flight",
    location: "Thessaloniki, Greece",
    summary:
      "Returned after an engine-related event and cabin depressurization reports; public reporting says investigators are assessing debris and engine damage.",
    severity: "Serious",
    status: "Under investigation",
    source: "Wall Street Journal public report",
    sourceUrl:
      "https://www.wsj.com/business/airlines/boeing-737-makes-emergency-landing-after-broken-window-injures-passenger-fa602ea1",
    details: ["Emergency landing", "Cabin pressure event", "Engine/debris focus"],
  },
  {
    id: 2,
    date: "2026-07-06",
    aircraft: "Boeing 737-800",
    operator: "Delta Air Lines Flight 2725",
    location: "San Francisco to Los Angeles; diverted to Fresno",
    summary:
      "Crew received an engine warning and diverted safely. FAA investigation was reported publicly; passengers continued by ground transport.",
    severity: "Watch",
    status: "Preliminary",
    source: "People / FAA-reported investigation",
    sourceUrl:
      "https://people.com/delta-crew-receives-engine-warning-mid-flight-during-route-to-lax-12014285",
    details: ["Engine warning", "Safe diversion", "No reported injuries"],
  },
  {
    id: 3,
    date: "2026-05-03",
    aircraft: "Boeing 767-400ER",
    operator: "United Airlines Flight 169",
    location: "Newark Liberty International Airport approach",
    summary:
      "Aircraft struck ground infrastructure on approach and landed safely. Public summaries say the NTSB classified the event as an accident due to aircraft damage.",
    severity: "Accident",
    status: "Under investigation",
    source: "NTSB / public investigation summaries",
    sourceUrl: "https://www.ntsb.gov/Pages/AviationQuery.aspx",
    details: ["Approach collision", "Aircraft damage", "Flight data review"],
  },
  {
    id: 4,
    date: "2026-03-17",
    aircraft: "Boeing 777F and Boeing 737",
    operator: "FedEx and Alaska Airlines flights",
    location: "Newark Liberty International Airport",
    summary:
      "Public runway-safety summaries describe a close landing sequence involving intersecting runways, with a go-around ordered before collision risk developed further.",
    severity: "Watch",
    status: "Preliminary",
    source: "FAA/NTSB runway safety public records",
    sourceUrl: "https://www.faa.gov/airports/runway_safety",
    details: ["Runway safety", "Go-around", "Close-call review"],
  },
  {
    id: 5,
    date: "2025-11-04",
    aircraft: "McDonnell Douglas MD-11F, Boeing heritage type",
    operator: "UPS Airlines Flight 2976",
    location: "Louisville, Kentucky",
    summary:
      "Cargo aircraft crashed after takeoff. Public NTSB reporting and later coverage focus on engine-mount inspection and maintenance-system factors.",
    severity: "Accident",
    status: "Under investigation",
    source: "Associated Press / NTSB reporting",
    sourceUrl: "https://apnews.com/article/d31d05f24d5a8277c76abae298d30e52",
    details: ["Fatal accident", "Engine mount focus", "Inspection schedule review"],
  },
  {
    id: 6,
    date: "2025-06-12",
    aircraft: "Boeing 787-8 Dreamliner",
    operator: "Air India Flight 171",
    location: "Ahmedabad, India",
    summary:
      "Fatal crash shortly after takeoff. Public preliminary material described both engines shutting down after fuel-control switch movement; cause remains under investigation.",
    severity: "Accident",
    status: "Under investigation",
    source: "AAIB India / public report coverage",
    sourceUrl: "https://aaib.gov.in/",
    details: ["Fatal accident", "Preliminary report", "Fuel-control sequence"],
  },
  {
    id: 7,
    date: "2024-01-05",
    aircraft: "Boeing 737 MAX 9",
    operator: "Alaska Airlines Flight 1282",
    location: "Portland, Oregon",
    summary:
      "Door plug separated in flight, causing decompression. The NTSB final report linked the event to missing bolts and manufacturing oversight failures.",
    severity: "Serious",
    status: "Final or closed",
    source: "NTSB investigation page",
    sourceUrl: "https://www.ntsb.gov/investigations/Pages/DCA24MA063.aspx",
    details: ["Door plug separation", "Decompression", "Final report available"],
  },
];

const sourceLinks = [
  {
    label: "NTSB aviation investigation search",
    url: "https://www.ntsb.gov/Pages/AviationQuery.aspx",
    note: "Best for official U.S. accident and serious-incident records.",
  },
  {
    label: "FAA accidents and incidents",
    url: "https://www.faa.gov/data_research/accident_incident",
    note: "Public FAA entry point for accident and incident datasets.",
  },
  {
    label: "FAA runway safety",
    url: "https://www.faa.gov/airports/runway_safety",
    note: "Public context for runway incursions, close calls, and safety programs.",
  },
  {
    label: "Aviation Herald Boeing reports",
    url: "https://avherald.com/",
    note: "Independent public occurrence reporting; useful for fast cross-checking.",
  },
];

const filters = ["All", "Watch", "Serious", "Accident"] as const;

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${value}T00:00:00Z`));
}

function daysAgo(value: string) {
  const start = new Date(`${value}T00:00:00Z`).getTime();
  const now = new Date("2026-07-11T00:00:00Z").getTime();
  const days = Math.max(0, Math.round((now - start) / 86_400_000));
  if (days === 0) return "today";
  if (days === 1) return "1 day ago";
  return `${days} days ago`;
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return incidents.filter((incident) => {
      const matchesFilter = activeFilter === "All" || incident.severity === activeFilter;
      const searchable = [
        incident.aircraft,
        incident.operator,
        incident.location,
        incident.summary,
        incident.status,
        ...incident.details,
      ]
        .join(" ")
        .toLowerCase();
      return matchesFilter && (!normalized || searchable.includes(normalized));
    });
  }, [activeFilter, query]);

  const accidentCount = incidents.filter((incident) => incident.severity === "Accident").length;
  const investigatingCount = incidents.filter(
    (incident) => incident.status !== "Final or closed",
  ).length;

  return (
    <main className="min-h-screen bg-[#f5f1e9] text-[#1d2329]">
      <section className="border-b border-[#d9d1c3] bg-[#1f2930] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 md:grid-cols-[1.15fr_0.85fr] md:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <p className="w-fit border border-[#f6c85f] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#f6c85f]">
                Public aviation safety watch
              </p>
              <div className="max-w-4xl space-y-4">
                <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
                  Recent Boeing incident tracker
                </h1>
                <p className="max-w-2xl text-base leading-7 text-[#d6e1e5] md:text-lg">
                  A focused view of recent Boeing aircraft events compiled from public reporting,
                  FAA and NTSB portals, and aviation safety references. Built for fast scanning,
                  not speculation.
                </p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="border border-white/15 bg-white/7 p-4">
                <p className="text-3xl font-semibold">{incidents.length}</p>
                <p className="text-sm text-[#b9c8cc]">tracked public events</p>
              </div>
              <div className="border border-white/15 bg-white/7 p-4">
                <p className="text-3xl font-semibold">{investigatingCount}</p>
                <p className="text-sm text-[#b9c8cc]">open or preliminary</p>
              </div>
              <div className="border border-white/15 bg-white/7 p-4">
                <p className="text-3xl font-semibold">{accidentCount}</p>
                <p className="text-sm text-[#b9c8cc]">classified accidents</p>
              </div>
            </div>
          </div>
          <aside className="self-end border border-[#506068] bg-[#11181d] p-5 shadow-2xl shadow-black/20">
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-sm font-medium text-[#d6e1e5]">Latest highlighted event</span>
              <span className="bg-[#a63d40] px-2 py-1 text-xs font-bold uppercase tracking-[0.12em]">
                Serious
              </span>
            </div>
            <p className="text-sm uppercase tracking-[0.14em] text-[#f6c85f]">Jul 10, 2026</p>
            <h2 className="mt-3 text-2xl font-semibold">737 NG emergency return in Greece</h2>
            <p className="mt-3 text-sm leading-6 text-[#c8d3d6]">
              Public reports describe an engine-related event followed by cabin pressure concerns.
              Official conclusions should come from investigating authorities.
            </p>
            <a
              href="https://www.ntsb.gov/Pages/AviationQuery.aspx"
              className="mt-5 inline-flex items-center gap-2 border border-[#f6c85f] px-4 py-2 text-sm font-semibold text-[#f6c85f] transition hover:bg-[#f6c85f] hover:text-[#11181d]"
            >
              Check official records <span aria-hidden="true">-&gt;</span>
            </a>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-6 md:px-8 lg:px-10">
        <div className="grid gap-4 border-b border-[#d8d0c2] pb-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <h2 className="text-2xl font-semibold">Incident board</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-[#5d6467]">
              Snapshot refreshed for July 11, 2026. Dates, status labels, and source links are
              included so each item can be checked against the public record.
            </p>
          </div>
          <label className="block min-w-0 md:w-80">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5d6467]">
              Search aircraft, location, or issue
            </span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="w-full border border-[#c9c0b2] bg-white px-4 py-3 text-sm outline-none transition placeholder:text-[#8d928f] focus:border-[#267c7c]"
              placeholder="Try engine, 737, Newark"
              type="search"
            />
          </label>
        </div>

        <div className="mt-5 flex flex-wrap gap-2" aria-label="Filter incidents by severity">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`border px-4 py-2 text-sm font-semibold transition ${
                activeFilter === filter
                  ? "border-[#1f2930] bg-[#1f2930] text-white"
                  : "border-[#c9c0b2] bg-white text-[#2f373b] hover:border-[#267c7c]"
              }`}
              type="button"
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {filtered.map((incident) => (
            <article key={incident.id} className="border border-[#d8d0c2] bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#eee8dc] pb-4">
                <div>
                  <p className="text-sm font-semibold text-[#267c7c]">{formatDate(incident.date)}</p>
                  <h3 className="mt-1 text-xl font-semibold leading-snug">{incident.aircraft}</h3>
                  <p className="mt-1 text-sm text-[#62696c]">{incident.operator}</p>
                </div>
                <div className="flex flex-col items-end gap-2 text-right">
                  <span
                    className={`px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] ${
                      incident.severity === "Accident"
                        ? "bg-[#642f33] text-white"
                        : incident.severity === "Serious"
                          ? "bg-[#a63d40] text-white"
                          : "bg-[#f6c85f] text-[#1f2930]"
                    }`}
                  >
                    {incident.severity}
                  </span>
                  <span className="text-xs text-[#777d7f]">{daysAgo(incident.date)}</span>
                </div>
              </div>

              <div className="py-4">
                <p className="text-sm font-semibold text-[#42494d]">{incident.location}</p>
                <p className="mt-3 text-sm leading-6 text-[#4c5457]">{incident.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {incident.details.map((detail) => (
                    <span key={detail} className="border border-[#d8d0c2] bg-[#fbf8f1] px-2.5 py-1 text-xs text-[#4c5457]">
                      {detail}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#eee8dc] pt-4">
                <span className="text-sm text-[#62696c]">Status: {incident.status}</span>
                <a
                  href={incident.sourceUrl}
                  className="text-sm font-semibold text-[#0b6f73] underline-offset-4 hover:underline"
                >
                  {incident.source}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[#d8d0c2] bg-[#e8e0d2]">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 md:grid-cols-[0.8fr_1.2fr] md:px-8 lg:px-10">
          <div>
            <h2 className="text-2xl font-semibold">Public resources</h2>
            <p className="mt-3 text-sm leading-6 text-[#555c60]">
              The tracker separates public claims from official findings. Use these resources to
              verify status before citing an event as final.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {sourceLinks.map((source) => (
              <a
                key={source.label}
                href={source.url}
                className="border border-[#c5baa8] bg-[#fdfaf4] p-4 transition hover:border-[#267c7c] hover:bg-white"
              >
                <h3 className="font-semibold text-[#1f2930]">{source.label}</h3>
                <p className="mt-2 text-sm leading-6 text-[#5d6467]">{source.note}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-7xl px-5 py-6 text-sm text-[#62696c] md:px-8 lg:px-10">
        <p>
          Public-information dashboard. It does not assign cause or fault; official findings belong
          to the relevant investigating authority.
        </p>
      </footer>
    </main>
  );
}
