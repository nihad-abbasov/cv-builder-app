# CV Builder

A modern, fully client-side CV builder. Create, customize, save, preview, and download a polished CV — without signing up, without a backend, and without your data ever leaving the browser.

## Features

- **Three professional templates:** Classic, Modern, Minimal — switch anytime without losing data.
- **Live preview** of your CV that updates as you type.
- **Drag and drop** to reorder sections and items inside sections (powered by [`@dnd-kit`](https://dndkit.com/)).
- **Customization controls:** font family, primary color, text size, section spacing, page margin, photo toggle, section icons.
- **Auto-save to `localStorage`** with manual *Save*, *Load*, and *Reset* actions.
- **PDF export** of the live preview to a clean A4 document.
- **Responsive UI:** desktop shows editor + preview side-by-side, mobile uses an Editor / Preview tab switcher.
- **Strongly typed** end-to-end with TypeScript, validated forms with React Hook Form + Zod.

## Tech stack

- **Next.js 16** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Zustand** for global state
- **React Hook Form** + **Zod** for validation
- **`@dnd-kit/*`** for drag and drop
- **`html2canvas-pro`** + **`jsPDF`** for PDF export (Pro fork supports modern CSS colors like `oklch`)
- **`lucide-react`** for icons
- **`sonner`** for toast notifications

## Getting started

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page. Click **Build CV** to launch the builder at [`/builder`](http://localhost:3000/builder).

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Next.js dev server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint |

## Project structure

```
app/
  page.tsx              # Landing page
  builder/page.tsx      # Builder page
  layout.tsx            # Root layout (fonts, Toaster)
  globals.css           # Tailwind + design tokens

components/
  landing/              # Hero, Features, TemplatePreview, HowItWorks, Footer
  builder/              # BuilderLayout, BuilderTopbar, BuilderSidebar,
                        # CVPreview, TemplateSelector, CustomizationPanel,
                        # DownloadButton
  forms/                # PersonalInfo, Experience, Education, Skills,
                        # Projects, Certifications, Languages, CustomSections,
                        # SectionOrder
  templates/            # ClassicTemplate, ModernTemplate, MinimalTemplate
  dnd/                  # SortableItem, SortableSection
  ui/                   # Button, Input/Textarea/Select/Label, ConfirmDialog

store/
  cv-store.ts           # Zustand store (CV data + actions)
  use-autosave.ts       # Debounced localStorage autosave

types/
  cv.ts                 # CVData, PersonalInfo, ExperienceItem, …

utils/
  cn.ts                 # clsx + tailwind-merge helper
  default-cv-data.ts    # Empty + sample CV data
  format.ts             # Date/filename helpers, uid()
  local-storage.ts      # Load/save/clear helpers
  pdf-export.ts         # html2canvas-pro + jsPDF
  validation.ts         # Zod schemas
```

## Notes

- **No backend.** Everything runs in the browser. Reloading the page restores your last CV automatically.
- **PDF rendering** uses `html2canvas-pro` (a fork of `html2canvas` with `oklch`/`oklab` support, required by Tailwind v4 colors).
- **Filename format** for downloads is `cv-<full-name-slug>.pdf`, or `my-cv.pdf` if the name is empty.
