# Job Radar

This directory mirrors the source of the existing Job Radar Site. It was copied from published Site version 13 (`d747713a663b6005e6cfe35387fa1cc5781601b0`) so the repository and hosted application can be maintained together.

- Site project ID: `appgprj_6b0e35bf98088191a427457bdbca1c7d` (also recorded in `.openai/hosting.json`).
- Live URL: <https://jobs.agustin.click>.
- The site's visitor access is managed by ChatGPT Sites and does not follow this repository's GitHub visibility.

## Local development

Requires Node.js `>=22.13.0`.

```powershell
cd apps/job-radar
npm ci
npm run dev
```

Use the Sites workflow for builds and publication. The code and Site's runtime data are separate: this directory contains source, not live D1 data, runtime secrets, or generated deployment output.

The local copies of the two ChatGPT automations are under `tasks/`. Their prompt files are intentionally git-ignored because they include personal job-search criteria.