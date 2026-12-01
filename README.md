<div align="center">

# CV Canvas

**Build a clean, college-format academic CV in your browser, then download it as a print-ready A4 PDF.**

[**Live demo: cv-canvas-rho.vercel.app**](https://cv-canvas-rho.vercel.app)

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

</div>

![CV Canvas editor with live preview](docs/screenshots/app-overview.png)

---

## Why CV Canvas?

Placement-cell CV formats are strict: fixed header layout, an education table, specific section names, and an exact page count. Getting that right in Word or LaTeX is fiddly. CV Canvas gives you a form on the left and the finished CV on the right. Fill in your details, watch the CV update as you type, and download the PDF when you're done.

There's no sign-up and no server: everything you type is saved in your own browser.

## Features

- **Two formats**: a compact **1-page CV** and a detailed **2-page CV**, each with its own saved data, so you can keep both.
- **Live preview**: the A4 preview updates as you type, in a LaTeX-style serif layout.
- **Automatic page flow (2-page)**: if page 1 overflows, the next section moves to page 2 for you.
- **One-click PDF export**: *Download PDF* opens a print-ready A4 view. Choose *Save as PDF* in the print dialog.
- **Autosave**: your data is stored in `localStorage` and is still there when you come back.
- **Flexible sections**: add or remove entries, bullet points and GitHub links, or delete a whole section you don't need.
- **Clear button**: reset the current CV to start fresh.

### Supported sections

| Section | 1-page | 2-page |
| --- | :---: | :---: |
| Header (name, year, college, DOB, email, enrollment no., department, specialization, mobile) | ✅ | ✅ |
| Education / Academic details table | ✅ | ✅ |
| Scholastic Achievements | ✅ | ✅ |
| Work Experience | ✅ | ✅ |
| Projects (academic and technical, with tech stack and GitHub links) | ✅ | ✅ |
| Skills (OS, programming, web, tools) | ✅ | ✅ |
| Courses Undertaken (core and breadth) | | ✅ |
| Positions of Responsibility | | ✅ |
| Extracurricular Activities | | ✅ |

## Screenshots

### 1-page CV

<p align="center">
  <img src="docs/screenshots/one-page-cv.png" alt="1-page CV preview" width="600" />
</p>

### 2-page CV

<table>
  <tr>
    <td><img src="docs/screenshots/two-page-cv-p1.png" alt="2-page CV, page 1" /></td>
    <td><img src="docs/screenshots/two-page-cv-p2.png" alt="2-page CV, page 2" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Page 1</sub></td>
    <td align="center"><sub>Page 2</sub></td>
  </tr>
</table>

## How to use

1. Open **[cv-canvas-rho.vercel.app](https://cv-canvas-rho.vercel.app)**.
2. Choose **1 Page CV** or **2 Page CV**.
3. Fill in the form on the left. The preview on the right updates as you type.
4. Click **Download PDF**, then choose **Save as PDF** in the print dialog.
   - Set paper size to **A4** and margins to **None**, and turn on **Background graphics** if the logo is missing.
   - If nothing opens, allow pop-ups for the site.

> Your data stays in your browser. Clearing site data or using a private window will erase it, so download your PDF before you do.

## Tech stack

- **[React 18](https://react.dev/)** + **[TypeScript](https://www.typescriptlang.org/)**, built with **[Vite](https://vitejs.dev/)**
- **[Tailwind CSS](https://tailwindcss.com/)** + **[shadcn/ui](https://ui.shadcn.com/)** (Radix UI) for the editor UI
- **[lucide-react](https://lucide.dev/)** icons, **[sonner](https://sonner.emilkowal.ski/)** toasts
- **[PostHog](https://posthog.com/)** for anonymous usage analytics (download events)
- **[Vitest](https://vitest.dev/)** + Testing Library and **[Playwright](https://playwright.dev/)** for tests
- Hosted on **[Vercel](https://vercel.com/)**

## Run locally

Requires **Node.js 18+**.

```bash
git clone https://github.com/yash-ag15/cv-canvas.git
cd cv-canvas
npm install
npm run dev
```

The app runs at `http://localhost:8080` (or the port Vite prints).

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Vitest test suite |

## Project structure

```
src/
├── pages/
│   └── Index.tsx          # Layout, tabs, autosave, PDF export
├── components/
│   ├── CVForm.tsx         # Form editor for every CV section
│   ├── CVPreview.tsx      # A4 CV renderer (1-page and 2-page) with overflow handling
│   └── ui/                # shadcn/ui components
├── data/
│   └── cvTypes.ts         # CVData types and default sample data
└── test/                  # Vitest tests
public/
└── college.jpeg           # College logo shown in the CV header
```

To use a different college logo, replace `public/college.jpeg`.

## Contributing

Issues and pull requests are welcome. For larger changes, please open an issue first to discuss what you'd like to change.

## Related

- **[Document Renamer](https://prd-document-renamer-sgsits.netlify.app)**: rename your documents in the college format.

## Authors

Made by **[Yash Agrawal](https://www.linkedin.com/in/yash-agrawal15/)** and **[Sahil Gupta](https://www.linkedin.com/in/sahil1337/)**.
