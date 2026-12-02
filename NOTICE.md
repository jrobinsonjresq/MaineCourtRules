# Notice

This file states what the license in [`LICENSE`](./LICENSE) does and does not cover.
Where it is ambiguous, `LICENSE` governs.

## Default: AGPL-3.0-or-later

Everything in this repository is licensed under the GNU Affero General Public
License, version 3 or (at your option) any later version — the code, the
stylesheets, the build configuration, the documentation, and the site's own
editorial prose (the changelog, the privacy page, the footer notes).

Copyright (C) 2025-2026 John Robinson.

The Affero license was chosen over the plain GPL because this is a website: the
AGPL's section 13 requires anyone who deploys a modified version for others to
use over a network to offer those users the modified source. A plain GPL fork
could be deployed as a closed, divergent copy of the Maine rules without that
obligation, which is the outcome this license exists to prevent.

## Exception 1: the rule text is not covered

The text of the Maine Rules of Civil Procedure, Criminal Procedure, Appellate
Procedure, and Evidence is an edict of a state government. No copyright is
claimed in it, by the maintainer or by anyone else, and no term of the AGPL
restricts its use.

This exception is defined by content, not by file path. The rule text lives
inside `.svelte` markup in `src/routes/*/(rule)/` and inside the caption strings
in each `src/routes/*/data.ts`, intermixed with material that _is_ covered. Take
the rule language itself freely. The markup, structure, components, and
typographic treatment around it remain under the AGPL.

Transcription is not authorship: corrections and formatting fixes to the rule
text do not create a copyright interest in it either.

## Exception 2: the marks are reserved

These files are **not** licensed under the AGPL. All rights are reserved in
them, and they may not be copied, modified, or redistributed:

- `static/JREsq Logo.png`
- `static/JREsq-stamp.png`

This reservation covers the image files themselves as well as the "JREsq" and
"J. Robinson, Esq." names and marks. It is an additional term of the kind
permitted by AGPL section 7(e).

Separately, and regardless of what you do with the code: a fork or derivative
deployment may not present itself as published, maintained, endorsed, or
reviewed by John Robinson or by his firm. Remove the attribution in the site
header and footer and substitute your own.

## Known gap: icon provenance

The icon glyphs in `src/lib/components/icon/`, the loading spinner inlined in
`src/app.html`, and `static/document.svg` carry the export signatures of a
third-party icon set rather than original drawing. Their upstream source and
license have not been established, so they are **not** asserted to be AGPL here.
They are in wide use and such sets are typically permissively licensed, but if
you are relying on this repository's licensing, treat those glyphs as unresolved.

The four procedure illustrations — `static/AppPro.svg`, `static/CivPro.svg`,
`static/CrimPro.svg`, and `static/Evidence.svg` — are original Inkscape work and
are covered by the AGPL as above.

## This is not legal advice

This repository republishes court rules. It does not give legal advice, and
nothing in it creates an attorney-client relationship. The site is not
affiliated with the State of Maine Judicial Branch. Verify rule language against
the [official publications](https://www.courts.maine.gov/rules/index.html#procedural)
before relying on it.
