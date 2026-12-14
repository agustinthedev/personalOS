# Personal OS

This repository holds source code and documentation for a collection of independent applications. A central Personal OS dashboard is planned for the repository root but has not been created yet.

## Applications

- [`apps/job-radar`](apps/job-radar/README.md): source for the existing Job Radar ChatGPT Site, based on published Site version 13.
- Future Sites such as Blog and Portfolio can live in their own `apps/<name>/` folders.

Each Site keeps its own framework configuration and lockfile. Site access (public or private) is configured in ChatGPT Sites and is separate from this GitHub repository's visibility.

## Job Radar task templates

Generic English templates for the two Site-linked Job Radar tasks are stored in [`apps/job-radar/tasks/`](apps/job-radar/tasks/README.md). Replace the documented placeholders before reusing them. These repository templates do not update or replace the schedules and prompts configured in ChatGPT Sites.
