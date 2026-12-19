<div id="top"></div>

<div align="center">

# InterfaceLab

[![CI](https://github.com/AddysEdge/interface-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/AddysEdge/interface-lab/actions/workflows/ci.yml)

### A community platform for discovering, building, and sharing reusable UI components.

</div>

> **Attribution.** InterfaceLab is a modified version of
> [**Atomox**](https://github.com/cosmoart/Atomox) by [cosmoart](https://github.com/cosmoart),
> licensed under the [Apache License 2.0](LICENSE). The application's features, UI and
> server actions come from Atomox. This repository renames it and makes the changes listed
> under [What this repository changed](#what-this-repository-changed). See [`NOTICE`](NOTICE)
> for the upstream commit and the list of modified files.

## Overview

**Development prototype.** CI checks linting and production compilation with dummy
credentials. Live sign-in, publishing and authorization need your own services and
database policies; see [setup and verification](docs/SETUP.md). A database migration
and RLS policy set are not yet included.

## Homepage build preview

![Server-rendered InterfaceLab homepage](docs/assets/homepage.png)

Captured from the generated production build in
[CI run 42759839034](https://github.com/AddysEdge/interface-lab/actions/runs/42759839034);
[capture metadata](docs/assets/preview.json) records the source commit and checks.
The component cards contain sample content. JavaScript, live authentication,
database operations and publishing were not exercised by this static preview.

---

## Features inherited from Atomox

These features are implemented in the Atomox code this project is based on. Without a
configured Clerk and Supabase backend, they have not been verified end to end here.

* **Component library:** browse buttons, cards, forms, sections and other UI patterns, grouped as
  *atoms* (small elements such as buttons, inputs and loaders) and *molecules* (larger patterns
  such as forms, navigation and hero sections).
* **Live preview:** components render in a sandboxed `iframe` before you use them.
* **Code copying:** copy a component's HTML, CSS and JavaScript.
* **Component creator:** a Monaco-based editor with a live preview.
* **Search, filtering and sorting:** by keyword, styling approach (Tailwind CSS or plain CSS),
  popularity or recency, with the state kept in the URL.
* **Accounts and community:** Clerk sign-in, user profiles, likes, comments and threaded replies.
* **Light and dark themes.**

Stack: Next.js (App Router, server actions), React, Tailwind CSS, Clerk, Supabase, Monaco Editor.

## What this repository changed

Measured against Atomox commit `77fffe6`. The full file list is in [`NOTICE`](NOTICE).

* **Stricter preview isolation.** All three preview frames (creator, editor and library
  cards) no longer use `allow-same-origin`, so user-supplied scripts run in an opaque origin
  instead of the application's origin. Library cards may navigate the top-level page only
  after a user click (`allow-top-navigation-by-user-activation` instead of `allow-top-navigation`).
* **Removed third-party tracking and promotion:** Google Analytics, the site-verification tag,
  the advertising component, and sponsor and award links. The project was renamed and its
  GitHub links repointed.
* **Configurable image host:** remote component images are allowed only from the optional
  `COMPONENT_IMAGE_HOST`, instead of a hard-coded CDN.
* **CI and setup:** a GitHub Actions workflow (lint, production build, and a check of the
  server-rendered homepage that captures the preview above), `.env.example`, and a
  [setup and verification guide](docs/SETUP.md).
* **Dependency maintenance:** pinned and updated dependencies.

## Known limitations

* **No database schema or Row Level Security (RLS) policies are included.** The server actions
  require a signed-in Clerk user and filter deletes by that user's ID. Component and like rows
  get the ID from the server, but comment rows do not set it in code, so they depend on a database
  default that is not included. The Supabase key is a public (browser-safe) key, so ownership is
  only enforced if the database's RLS policies enforce it, and those policies are not part of
  this repository.
* **The live integration is unverified.** Sign-in, publishing, likes, comments and
  cross-user restrictions have not been tested against a configured backend.
* **No automated tests** beyond lint, the production build and the homepage check.
* The component insert copies client-supplied fields (the user fields are overwritten on the
  server); a reviewed schema should constrain which columns a client may set.
* The editor loads Monaco Editor from the jsDelivr CDN at runtime.
* Some `npm audit` advisories can only be fixed with major upgrades (Next.js 16, zod 4); see
  [PR #2](https://github.com/AddysEdge/interface-lab/pull/2).

---

## Getting started

### 1. Clone the repository

```bash
git clone https://github.com/AddysEdge/interface-lab.git
cd interface-lab
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure your services

Copy `.env.example` to the gitignored `.env.local` and add your own Clerk and
Supabase configuration. The [setup guide](docs/SETUP.md) explains the remaining
database and authorization prerequisites.

Required values:

```dotenv
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_KEY=
```

For component screenshots hosted on your own storage, also set `COMPONENT_IMAGE_HOST`
to the HTTPS hostname only (without `https://` or a path). Clerk avatars are allowed
by default.

### 4. Start the development server

```bash
npm run dev
```

Open the local development URL shown in your terminal.

### Checks

```bash
npm run lint
npm run build
npm run preview:check   # after a build; needs a local Chrome (PREVIEW_BROWSER_CHANNEL=chrome)
```

---

## License

Distributed under the **Apache License 2.0**, the license of the upstream Atomox project.
See [`LICENSE`](./LICENSE) and [`NOTICE`](./NOTICE).

<p align="right">
  <a href="#top">Back to top</a>
</p>
