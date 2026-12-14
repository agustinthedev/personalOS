# Personal OS

This repository is being reshaped into a collection of small applications, with a central Personal OS dashboard planned for the repository root. The dashboard has not been created yet.

## Applications

- [`apps/job-radar`](apps/job-radar/README.md): source for the existing Job Radar ChatGPT Site, taken from published Site source version 13.
- Future Sites such as Blog and Portfolio can live in their own `apps/<name>/` folders.

Each Site keeps its own framework configuration and lockfile. Site access (public or private) is configured in ChatGPT Sites and is separate from this GitHub repository's visibility.

## Job Radar task prompts

The two ChatGPT automation prompts used with Job Radar are saved in `apps/job-radar/tasks/` in the local checkout. They contain personal employment preferences and compensation thresholds, so those prompt files are excluded from this public GitHub repository. Their folder and handling are described in [`apps/job-radar/tasks/README.md`](apps/job-radar/tasks/README.md).