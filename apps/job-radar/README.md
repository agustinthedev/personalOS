# Job Radar

This directory contains the source for the existing Job Radar Site, based on published Site version 13. Keep this app isolated from the future dashboard and other Sites in the Personal OS repository.

The `.openai/hosting.json` file contains the Site binding required by the Sites workflow. Preserve it when preparing source for the existing Site. Visitor access is managed by ChatGPT Sites and does not follow this repository's GitHub visibility.

## Local development

Requires Node.js `>=22.13.0`.

```powershell
cd apps/job-radar
npm ci
npm run dev
```

Use the Sites workflow for builds and publication. This directory contains source, not live D1 data, runtime secrets, or generated deployment output.

The `tasks/` directory contains generic English templates for the two Site-linked automations. Review its README and replace the setup placeholders before reuse. Editing these files does not change the active Site automations.

## Source structure

- `app/`: Site routes, application UI, and API handlers.
- `db/` and `drizzle/`: D1 access, schema, and migrations.
- `lib/`: Job Radar data operations, connector contracts, and PDF generation.
- `scripts/` and `vite.config.ts`: Sites development, connector preview, and build support.
- `worker/index.ts`: required Cloudflare Worker entry point referenced by `vite.config.ts`; it is part of the current Site runtime, not leftover sample code.

Optional starter material and unused generated UI components have been removed.
