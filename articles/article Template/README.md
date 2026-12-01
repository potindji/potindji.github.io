# Article template

Copy this folder to a new dated, kebab-case folder under `articles/`, for
example `articles/2026-12-01-example-study/`. Keep the folder at the same
depth so the relative links to shared images, logo, and stylesheet continue
to work.

Then update:

1. `myst.yml`: article title, subtitle, date, authors, ORCIDs, and banner.
2. `index.md`: title, abstract, sections, figures, data availability, and
   references.
3. Root `myst.yml`, `index.md`, and `articles/index.md`: add the new route to
   the navigation and article listings.

The `figures/` directory contains copies of the two example images supplied
in the repository's `images/` folder. Replace or remove them as appropriate,
and verify image provenance, permissions, and captions before publication.
Replace every placeholder author and ORCID with verified details.

The build intentionally ignores this folder. It builds article directories
with a `myst.yml` after they are copied to a new folder name.
