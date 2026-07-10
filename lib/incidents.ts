export type Severity = "Watch" | "Serious" | "Accident";
export type Status = "Preliminary" | "Under investigation" | "Final or closed";

export type Incident = {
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

export const incidents: Incident[] = [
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
