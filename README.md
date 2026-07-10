# Boeing Incident Tracker

A public-resource dashboard for recent Boeing-related aviation incidents. The site was built with ChatGPT Sites, Vinext, React, and Tailwind CSS, and is deployed at:

https://boeing-incident-tracker.moby24.chatgpt.site

## What It Does

- Shows recent Boeing-related public incident records in a searchable dashboard.
- Provides severity and status filters.
- Links each item back to public aviation safety or news sources.
- Exposes the same incident data through a backend API endpoint.

## API

```text
GET /api/incidents
```

Example filters:

```text
/api/incidents?severity=Accident
/api/incidents?severity=Serious
/api/incidents?q=engine
```

The endpoint returns:

- `incidents`: matching incident records
- `meta.total`: number of records returned
- `meta.available`: total records in the snapshot
- `meta.generatedAt`: response timestamp

## Local Development

```bash
npm install
npm run dev
npm run build
```

## Notes

This project is a public-information dashboard. It does not assign cause or fault; official findings belong to the relevant investigating authority.
