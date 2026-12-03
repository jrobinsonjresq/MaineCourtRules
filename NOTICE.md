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

## Exception 3: third-party icons

The icon glyphs below are not original to this project. Their path geometry was
taken from third-party icon sets and is unmodified. The Svelte component
wrappers around them — the props, sizing, color and animation classes — are
original and are AGPL as above.

| File                                                | Upstream icon       | Set                        | License    |
| --------------------------------------------------- | ------------------- | -------------------------- | ---------- |
| `src/lib/components/icon/CloseIcon.svelte`          | `close`             | Material Symbols (Google)  | Apache-2.0 |
| `src/lib/components/icon/ErrorIcon.svelte`          | `octagon-alert`     | Lucide                     | ISC        |
| `src/lib/components/icon/FontSettingsIcon.svelte`   | `font-size-ai`      | Remix Icon (Remix Design)  | Apache-2.0 |
| `src/lib/components/icon/LoadingIcon.svelte`        | `loading-3-line`    | MingCute (MingCute Design) | Apache-2.0 |
| `src/lib/components/icon/SearchIcon.svelte`         | `search-fill`       | Eva Icons (Akveo)          | MIT        |
| `src/lib/components/icon/TableOfContentIcon.svelte` | `table-of-contents` | Carbon (IBM)               | Apache-2.0 |
| the loading spinner inlined in `src/app.html`       | `loading-3-line`    | MingCute (MingCute Design) | Apache-2.0 |
| `static/document.svg`                               | `book-sharp`        | Ionicons (Ionic)           | MIT        |

### Apache-2.0 glyphs

Material Symbols, Remix Icon, MingCute and Carbon are licensed under the Apache
License, Version 2.0. A copy is in
[`LICENSES/Apache-2.0.txt`](./LICENSES/Apache-2.0.txt).

    Material Symbols — Copyright Google LLC
    Remix Icon — Copyright Remix Design
    MingCute — Copyright MingCute Design
    Carbon — Copyright 2015 IBM Corp.

Statement of changes under Apache-2.0 section 4(b): these glyphs were extracted
as single paths and wrapped as Svelte components, with class, width, height,
color and animation attributes supplied by this project. Some retain a
transparent bounding rectangle from the original export. The path geometry is
unchanged.

`font-size-ai` was obtained from Remix Icon v4.5.0 (October 2024), when the set
was licensed under Apache-2.0, and this copy remains under that license. Remix
Design relicensed the set under the bespoke "Remix Icon License v1.0" in January 2026. Anyone obtaining Remix Icon from upstream today receives those newer terms,
which differ materially; the Apache-2.0 release remains available from the
project's history.

### MIT glyphs

    Eva Icons — Copyright (c) 2018 Akveo.
    Ionicons — Copyright (c) 2015-present Ionic (http://ionic.io/)

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in
    all copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE.

`static/document.svg` is Ionicons' `book-sharp` with the fill color changed and
a white stroke added. The path is unchanged.

### ISC glyph

`ErrorIcon.svelte` is Lucide's `octagon-alert`.

    Lucide — Copyright (c) 2026 Lucide Icons and Contributors

    Permission to use, copy, modify, and/or distribute this software for any
    purpose with or without fee is hereby granted, provided that the above
    copyright notice and this permission notice appear in all copies.

    THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
    WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
    MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
    ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
    WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
    ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
    OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

Lucide's own license file lists `alert-octagon` — since renamed `octagon-alert`
— among the icons derived from the Feather project, so that project's notice
travels with it too:

    Feather — Copyright (c) 2013-present Cole Bemis

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in
    all copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE.

### Relicensing

The permissive licenses above allow this project to distribute these glyphs as
part of an AGPL work, and the project as a whole is offered under the AGPL. The
notices in this section are retained as those licenses require, and a recipient
may also take any of these glyphs directly from its upstream set under that
set's own license.

The four procedure illustrations — `static/AppPro.svg`, `static/CivPro.svg`,
`static/CrimPro.svg`, and `static/Evidence.svg` — are original Inkscape work and
are covered by the AGPL as above.

## This is not legal advice

This repository republishes court rules. It does not give legal advice, and
nothing in it creates an attorney-client relationship. The site is not
affiliated with the State of Maine Judicial Branch. Verify rule language against
the [official publications](https://www.courts.maine.gov/rules/index.html#procedural)
before relying on it.
