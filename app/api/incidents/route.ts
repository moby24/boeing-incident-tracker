import { incidents } from "../../../lib/incidents";

export const runtime = "edge";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const severity = url.searchParams.get("severity");
  const status = url.searchParams.get("status");
  const query = url.searchParams.get("q")?.trim().toLowerCase();

  const filtered = incidents.filter((incident) => {
    const matchesSeverity =
      !severity || severity === "All" || incident.severity.toLowerCase() === severity.toLowerCase();
    const matchesStatus =
      !status || incident.status.toLowerCase() === status.toLowerCase();
    const searchable = [
      incident.aircraft,
      incident.operator,
      incident.location,
      incident.summary,
      incident.status,
      incident.severity,
      incident.source,
      ...incident.details,
    ]
      .join(" ")
      .toLowerCase();

    return matchesSeverity && matchesStatus && (!query || searchable.includes(query));
  });

  return Response.json({
    incidents: filtered,
    meta: {
      total: filtered.length,
      available: incidents.length,
      generatedAt: new Date().toISOString(),
      source: "public-resource snapshot",
      filters: {
        severity: severity ?? null,
        status: status ?? null,
        q: query ?? null,
      },
    },
  });
}
