<div align="center">

<img src="public/favicon.svg" width="72" alt="HireReady logo" />

# HireReady

### A resume that gets read.

**Build it with a live preview. Score it like an applicant tracking system would. Match it to the exact job.**

![React](https://img.shields.io/badge/React-18-2a35d4?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-2a35d4?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-build-ffb300?style=flat-square&logo=vite&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Auth%20%C2%B7%20DB%20%C2%B7%20Edge-11113a?style=flat-square&logo=supabase&logoColor=3ecf8e)
![License: MIT](https://img.shields.io/badge/License-MIT-ffb300?style=flat-square)

<br />

<img src="docs/screenshots/landing-1.jpg" alt="HireReady landing page" width="860" />

</div>

---

## At a glance

| | |
|---|---|
| **0 to 100** | ATS score for every resume |
| **4** | areas scored on their own: keywords, formatting, achievements, action verbs |
| **3** | Lens sub-scores: skills (40%), experience (30%), keywords (30%) |
| **4** | AI edge functions: analyze, match, parse, polish |
| **1 click** | to a print-ready PDF |

---

## What it does

| Feature | What you get |
|---|---|
| **Resume builder** | Edit on the left, see the finished page on the right. Reorder sections, export a PDF. |
| **Paste to import** | Paste an old resume as plain text and it is split into editable fields. |
| **ATS score** | A 0 to 100 score, found and missing keywords, and ranked fixes with priorities. |
| **Lens** | Paste a job description. Get a match score, a skill-gap roadmap, project ideas, quick wins and a long-term plan. |
| **Magic Polish** | Rewrites summaries and bullets into sharper, action-verb-led lines. |
| **Cloud save** | Keep one resume per role, return later, re-run the analysis after every change. |

---

## Tour

<table>
<tr>
<td width="50%"><b>Builder</b><br/><img src="docs/screenshots/builder.jpg" alt="Resume builder" /></td>
<td width="50%"><b>ATS review</b><br/><img src="docs/screenshots/ats.jpg" alt="ATS review" /></td>
</tr>
<tr>
<td width="50%"><b>Lens</b><br/><img src="docs/screenshots/lens.jpg" alt="Lens job match" /></td>
<td width="50%"><b>Dashboard</b><br/><img src="docs/screenshots/dashboard.jpg" alt="Dashboard" /></td>
</tr>
<tr>
<td width="50%"><b>Sign in</b><br/><img src="docs/screenshots/auth.jpg" alt="Sign in" /></td>
<td width="50%"><b>Mobile</b><br/><img src="docs/screenshots/mobile.jpg" alt="Mobile landing page" width="200" /></td>
</tr>
</table>

<sub>Screenshots use sample data and a mocked backend.</sub>

---

## How a resume moves through it

```mermaid
flowchart LR
    A([Paste or write]) --> B[Builder<br/>live preview]
    B --> C{Save}
    C -->|signed in| D[(Supabase<br/>resumes)]
    B --> E[Magic Polish]
    E --> B
    D --> F[ATS review]
    D --> G[Lens]
    F --> H[/Score, keywords, fixes/]
    G --> I[/Match, gaps, roadmap/]
    H --> B
    I --> B
    B --> J([PDF export])
```

## How the AI calls work

```mermaid
sequenceDiagram
    participant U as You
    participant W as React app
    participant E as Edge function (Deno)
    participant L as LLM gateway
    U->>W: Click Analyze
    W->>E: resume text (+ job description for Lens)
    E->>L: prompt + function-calling schema
    L-->>E: structured JSON
    E-->>W: typed result
    W-->>U: score, keywords, ranked fixes
```

Every AI feature returns schema-checked JSON (score breakdowns, keyword arrays, ranked actions), not free text.

## Architecture

```mermaid
flowchart TB
    subgraph Client["Browser: React + Vite + Tailwind"]
        R1[Landing] --- R2[Auth]
        R2 --> R3[Dashboard]
        R3 --> R4[Builder]
        R3 --> R5[ATS review]
        R3 --> R6[Lens]
        R3 --> R7[Settings]
    end
    subgraph Supabase
        AU[Auth]
        DB[(Postgres<br/>resumes, analysis, lens_analyses)]
        subgraph Fn["Edge functions"]
            F1[analyze-resume]
            F2[lens-analyze]
            F3[parse-resume]
            F4[polish-text]
        end
    end
    Client <--> AU
    Client <--> DB
    R5 --> F1
    R6 --> F2
    R4 --> F3
    R4 --> F4
```

---

## Design

Porcelain: a light, editorial look with one loud accent.

| Role | Colour | Hex |
|---|---|---|
| Ground | lavender-white | `#f5f4fb` |
| Primary | ultramarine | `#2a35d4` |
| Ink | deep navy | `#11113a` |
| Odd one out | saffron | `#ffb300` |

Type: **Instrument Serif** for headlines, **Plus Jakarta Sans** for everything else. Resumes and PDFs stay in **Inter** so exports are unchanged.

Motion comes from [React Bits](https://reactbits.dev) (iridescent backdrop, split-word headline, spotlight cards, count-up, magnet button, scroll reveal), Lenis smooth scrolling and GSAP. All of it respects reduced-motion settings.

---

## Tech stack

| Layer | Tools |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui (Radix), React Router, React Hook Form + Zod, React Query |
| Motion | GSAP, Lenis, Motion, OGL, React Bits |
| Backend | Supabase: Auth, Postgres, Edge Functions on Deno |
| AI | LLM function-calling through the edge functions |
| Quality | ESLint, Vitest, Playwright |

## Project structure

```
src/
├── components/
│   ├── bits/        React Bits animation components
│   ├── brand/       Logo, splash screen
│   ├── landing/     Hero backdrop, resume mock-up
│   ├── resume/      ResumeForm, ResumePreview, PasteResumeDialog
│   ├── dashboard/   Sidebar
│   └── ui/          shadcn/ui primitives
├── pages/           Landing, Auth, Dashboard*, NotFound
├── contexts/        AuthContext
├── integrations/    Supabase client and types
└── types/resume.ts  ResumeData schema
supabase/
├── functions/       analyze-resume, lens-analyze, parse-resume, polish-text
└── migrations/      resumes, analysis, lens_analyses
```

---

## Getting started

```bash
git clone https://github.com/iamnikhil-adev/HireReady.git
cd HireReady
npm install --legacy-peer-deps

# add your Supabase URL and publishable key
printf 'VITE_SUPABASE_URL=...\nVITE_SUPABASE_PUBLISHABLE_KEY=...\n' > .env.local

npm run dev
```

Open <http://localhost:5173>.

**See the splash screen:** open <http://localhost:5173/?splash=1>, or use *Replay the intro* in the site footer.

| Script | Does |
|---|---|
| `npm run dev` | start the dev server |
| `npm run build` | production build |
| `npm run lint` | lint the codebase |
| `npm test` | unit tests (Vitest) |

## Roadmap

- [ ] Multiple resume templates
- [ ] Shareable public resume links
- [ ] Cover letter generator

## Contributing

Issues and pull requests are welcome. Open one if you spot a bug or have an idea.

## License

Released under the [MIT License](LICENSE).

---

<div align="center">

### Get in touch

[![LinkedIn](https://img.shields.io/badge/LinkedIn-nikhil--chandwani-2a35d4?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/nikhil-chandwani/)
[![Instagram](https://img.shields.io/badge/Instagram-i.am.nikhil.__-ffb300?style=flat-square&logo=instagram&logoColor=white)](https://www.instagram.com/i.am.nikhil._/)
[![Email](https://img.shields.io/badge/Email-chandwani.n.m%40gmail.com-11113a?style=flat-square&logo=gmail&logoColor=white)](mailto:chandwani.n.m@gmail.com)

Built by [**Nikhil Chandwani**](https://github.com/iamnikhil-adev)

</div>
