# Basal React Template

## 1. Goal
This repository serves as a production-ready template for potential customers' websites. It provides a curated stack (React + TypeScript + Material UI + Tailwind CSS v4 + Vitest + Playwright) with opinionated structure, tooling (ESLint, Stylelint, Prettier, SonarQube, GitLab CI), and conventions to accelerate delivery while maintaining code quality and scalability.

Key objectives:
- Accelerate project bootstrapping and onboarding.
- Enforce consistent architecture, naming, and styling conventions.
- Provide testing setup (unit, component, E2E) out of the box.
- Offer extensibility hooks for domain-specific features.
- Serve as a reference for best practices in UI composition (ui/widgets/sections/layouts).

## 2. Repository Structure
High-level layout:
```
root
├─ src/                  # Application source code
├─ __tests__/            # Unit/component test helpers & structured component tests
├─ e2e/                  # Playwright end-to-end tests & config
├─ dev/                  # Development-only tooling: Dockerfiles, custom linters/plugins, build helpers
├─ stylelint.config.mjs  # Stylelint configuration (custom CSS variable rule)
├─ eslint.config.mts     # ESLint flat config
├─ tsconfig*.json        # TypeScript configuration variants
├─ vite.config.ts        # Vite build/dev server config
├─ vitest.setup.ts       # Vitest global test setup
└─ README.md             # Project documentation (this file)
```

Detailed `src/` structure:
```
src/
├─ App.tsx               # Root application component
├─ main.tsx              # Entry point: mounts React app
├─ assets/               # Static assets (non-code)
│  ├─ images/            # Raster/bitmap assets & SVGs not as components
│  ├─ icons/             # Icon assets: prefer SVG (auto transformed to React via vite-plugin-svgr); other formats allowed
│
├─ components/           # Reusable presentation & composition layers
│  ├─ ui/                # Primitive / base UI components (MUI + light wrappers)
│  ├─ widgets/           # Composite components (business or feature blocks)
│  └─ sections/          # Large page sections (story/content groupings)
├─ const/                # Application-wide constants (env keys, enums, tokens)
├─ frameworkBinding/     # Framework/library integration binders (providers, adapters)
├─ hooks/                # Custom React hooks (logic reuse)
├─ i18n/                 # Internationalization setup & locale resources
├─ layouts/              # Page-level layout shells (frames, nav wrappers)
├─ pages/                # Route components (react-router v7 targets)
├─ styles/               # Global and design-tokens CSS (Tailwind + custom vars)
│  └─ main.css           # Tailwind entry + custom theme variables
├─ tsDeclarations/       # Global *.d.ts declarations (ambient + module augmentation)
├─ utils/                # Pure utility functions (formatters, helpers)
└─ favicon.ico
```

Test-related folders:
```
__tests__/
  mock.tsx               # Shared test utilities/mocks
  config/                # Vitest configuration
  components/            # Component-level test organization
    ui/                  # Tests for primitives
    widgets/             # Tests for composites
    sections/            # Tests for large section assemblies

e2e/
  basic.e2e.ts           # Sample Playwright spec
  config/                # Playwright configuration & lifecycle
    fixtures.ts
    global.setup.ts
    global.teardown.ts
    mcr.config.ts
```

Development tooling (dev/):
```
dev/
  Dockerfile                 # Base development/runtime image
  Dockerfile.playwright      # Extended image for running Playwright E2E in CI
  stylelint/                 # Custom Stylelint plugins & related tooling
    stylelint-custom-css-vars.mjs  # Enforces CSS variable numeric suffix + rem unit convention
```

Guideline: Place any non-shipping (dev/only) framework adapters, inspection scripts, or custom static analysis plugins inside `dev/` to keep production bundle surface minimal and clearly separated from runtime code.

## 3. Folder Purpose
- `frameworkBinding/`: Home for integration wrappers that bind or adapt external frameworks/libraries (e.g., Tailwind v4 provider wrapping Material UI, future auth/analytics bridging layers). Anything that wires cross-library behavior lives here instead of `utils/`.
- `tsDeclarations/`: Centralized global TypeScript declaration files (`*.d.ts`). Use for ambient types, `declare module` augmentation, custom env variable typings, and patch types for third‑party libs.
- `assets/icons/`: SVG-first icon repository. `.svg` files are transformed into React components through `vite-plugin-svgr` (e.g. `import Logo from '@/assets/icons/logo.svg';`). Non‑SVG (PNG/WebP) fallbacks may also live here but should be minimized.

> Convention: integration logic ≠ business logic. Keep integration in `frameworkBinding/`, keep stateless helpers in `utils/`, and keep all global type surface changes in `tsDeclarations/` for discoverability.

## 4. Tooling & Quality Stack
This template ships with an end-to-end developer enablement toolchain:

| Category | Tool | Purpose / Notes |
|----------|------|-----------------|
| Dev Server & Build | Vite (`vite.config.ts`) | Fast HMR, TS + JSX transform, build bundling |
| UI Layer | React 19 | Core rendering model (includes modern features) |
| Styling | Tailwind CSS v4 + CSS variables | Utility-first design + custom design tokens in `styles/main.css` |
| Component Library | Material UI (MUI) | Accessible, themeable primitives; extended in `components/ui` |
| Icon Pipeline | `vite-plugin-svgr` | Imports `.svg` as React components (`import Icon from '.../icon.svg'`) |
| Internationalization | i18next + react-i18next | Locale loading & translation hooks (`i18n/`) |
| Testing (Unit/Component) | Vitest + Testing Library | Fast JSDOM tests; setup in `vitest.setup.ts` |
| Testing (E2E) | Playwright | Cross-browser automated journeys (`e2e/`) |
| Coverage Instrumentation | `monocart-coverage-reports` + V8 | Mergeable coverage for unit tests & (optionally) E2E |
| Lint (Code) | ESLint (flat config) | TS/React rules, a11y, Tailwind, hooks enforcement |
| Lint (Styles) | Stylelint + custom rule | Enforces CSS variable numeric suffix + `rem` unit (`dev/stylelint/...`) |
| Formatting | Prettier | Consistent, automated formatting (integrated in editor + CI) |
| Static Analysis | SonarQube | Deeper code smells, security hotspots; configured via `sonar-project.properties` |
| Type Safety | TypeScript | Strict typing; shared configs `tsconfig*.json` |
| CI Automation | GitLab CI (`.gitlab-ci.yml`) | Pipeline: install → lint → test → build → (optional) deploy |
| Package Manager | pnpm | Efficient, content-addressable dependency store |

### Custom Stylelint Rule
The rule `plugin/css-var-naming-rem` lives in `dev/stylelint/stylelint-custom-css-vars.mjs` and validates:
1. CSS custom property names with numeric suffix (e.g. `--space-2.5r`) must end in `r`.
2. Values must use `rem` units.

### Lint Scripts
Defined in `package.json`:
```
pnpm run lint:eslint   # ESLint (max 10 warnings)
pnpm run lint:css      # Stylelint (CSS & Tailwind)
pnpm run lint:prettier # Formatting check (no write)
pnpm run lint          # All of the above
```

If you have a question about any style-related rule (or want to propose an override), consult the Stylelint documentation first:
https://stylelint.io

After confirming behavior in the official docs, open an internal discussion if a rule change is still needed.

### Test Scripts
```
pnpm run test:unit     # Vitest + coverage
pnpm run test:e2e      # Playwright specs
pnpm run test          # Both suites
```

### Dev / Build
```
pnpm run dev           # Start Vite dev server
pnpm run build         # Type-check + bundle
pnpm run preview       # Preview production build locally
```

### Coverage & Quality Gate
Vitest produces coverage reports (text + `lcov`) which are ingested by SonarQube. SonarQube enforces the quality gate: overall and (optionally, if enabled in the SonarQube project settings) new code coverage must be >= 80% for lines / branches / functions / statements.

### Adding New Tooling
Place custom development-only analyzers, generators, or build-time adapters inside `dev/` to keep the runtime surface lean.

## 4.1 Recommended Library Usage
### React Router (Data APIs with `createBrowserRouter`)
We use the data router API (`createBrowserRouter`) to enable:
- Data loading (loader functions with `useLoaderData()`)
- Actions (mutations & form submissions via `action` + `<Form />` or `fetcher` APIs)
- Nested routing (hierarchical UI composition)
- Layout routes (shared shells: navigation, theme providers, guards)

#### Why
Centralizing data dependencies at the route layer improves:
- Predictability (data fetched before render)
- Error handling (errorElement boundary per branch)
- Streaming & deferred data (future friendly)
- Code splitting via `lazy` route objects

#### Pattern Overview
1. Top-level layout route provides global frame (`<RootLayout />`).
2. Child layout routes wrap feature groups (`<SettingsLayout />`).
3. Leaf routes render pages; loaders fetch read-only data; actions perform writes.
4. Revalidation happens automatically on navigation or manually via `revalidate()` / action success.

#### Example
```tsx
// router.tsx
import { createBrowserRouter } from 'react-router';
import { RootLayout } from '@/layouts/RootLayout';
import { ErrorBoundaryPage } from '@/pages/ErrorBoundaryPage';
import { HomePage, homeLoader } from '@/pages/HomePage';
import { SettingsLayout } from '@/pages/settings/SettingsLayout';
import { SettingsOverview } from '@/pages/settings/SettingsOverview';
import { ProfilePage, profileAction } from '@/pages/settings/ProfilePage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    loader: async () => {
      // Fetch global context (e.g., current user, feature flags)
      const user = await fetch('/api/me').then(r => r.json());
      return { user };
    },
    action: async ({ request }) => {
      // Optional global action (e.g., logout)
      const formData = await request.formData();
      if (formData.get('intent') === 'logout') {
        await fetch('/api/logout', { method: 'POST' });
        return { loggedOut: true };
      }
      return null;
    },
    errorElement: <ErrorBoundaryPage />,
    children: [
      { index: true, element: <HomePage />, loader: homeLoader },
      {
        path: 'settings',
        element: <SettingsLayout />,
        children: [
          { index: true, element: <SettingsOverview /> },
          { path: 'profile', element: <ProfilePage />, action: profileAction },
        ],
      },
      {
        path: 'contact',
        lazy: () => import('@/pages/ContactRoute'), // dynamic code + loader/action from module
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
```

```tsx
// main.tsx
import { RouterProvider } from 'react-router';
import { router } from './router';

export function Bootstrap() {
  return <RouterProvider router={router} />;
}
```

#### Loader & Action Guidelines
- Keep loaders idempotent & side-effect free (only read data).
- Actions perform mutations; return structured results (redirect, JSON, form errors).
- Use `defer()` for partial / streaming data if response includes slow segments.
- Handle auth/guard logic at layout route level for consistent enforcement.
- Co-locate route component + its loader/action for maintainability.

#### Error & Boundary Strategy
- Provide `errorElement` at major layout boundaries to isolate failure domains.
- Wrap critical UI with React error boundaries for runtime exceptions (distinct from data errors).

#### Naming Conventions
- `*Page.tsx` for leaf route UI.
- `*Layout.tsx` for layout route wrappers.
- `*Route.tsx` for lazy-loaded composite modules exporting `loader`, `action`, and a default component.

#### References
Official docs: https://reactrouter.com/start/data/routing

> Future additions: caching strategy wrapper (React Query integration at loader layer), progressive enhancement patterns with `<Form>` and optimistic UI.

## Tailwind CSS v4 Theme Variables & Design Tokens
Tailwind v4 encourages defining design tokens in a central theme layer so utilities remain consistent and scalable. We extend the base theme via `@theme` (see `src/styles/main.css`) and expose semantic variables that map to raw values.

### Authoring Rules
Follow the official theme specification: https://tailwindcss.com/docs/theme

1. Define Tokens Centrally:
  - Spacing, colors, radii, font sizes, z-index, durations, etc. live in the `@theme { ... }` block.
  - Prefer semantic names (e.g. `--color-brand-primary`) over raw color names unless the palette is intentionally neutral.
2. Spacing From Figma (px → rem):
  - Figma specs list spacing in pixels. Convert by dividing by 16 to obtain rem: `remValue = px / 16`.
  - Example: `160px → 10rem` so define `--spacing-10r: 10rem;`
  - Keep up to 3 decimal places max for non-integers (e.g. `6px → 0-375rem → --spacing-0-375r`). Prefer simplifying if it maps to an existing token.
  - If the result is a repeating decimal, round to the nearest 0.001 (e.g. 5px → 0-3125rem → keep 0-3125 as-is since it is finite).
3. Numeric Suffix Convention (Spacing):
  - Custom spacing variables with numeric suffixes (e.g. `--spacing-2.5r`) must end with `r` and use `rem` units (enforced by custom Stylelint rule).
4. Do Not Inline Magic Numbers:
  - When adding a new size/color in a component, add a token first; avoid sprinkling raw hex values or ad‑hoc spacing.
5. Layer Ordering:
  - Keep theme variable declarations high in the CSS entry (`main.css`) before component/style layers so all utilities can consume them.
6. Token Lifecycles:
  - If a token is no longer referenced, remove it in a cleanup PR to prevent drift.
7. Color Naming Conventions:
   - Use https://www.color-name.com (or another authoritative naming source) to derive a human-friendly base name for a new color.
   - Define the token as `--color-<name>: <hex>;` e.g. `--color-iris: #3E4ED2;`.
   - If multiple distinct hex values resolve to the same base name, append either:
     - A numeric suffix: `--color-iris-1`, `--color-iris-2`, OR
     - A semantic suffix: `--color-iris-article-header`, `--color-iris-button-hover`.
   - Prefer a semantic suffix over numeric when the usage context is stable and meaningful.
   - Do NOT add a suffix if only a single token with that base name exists.
   - Avoid duplicating near-identical colors—reuse an existing token unless a new contrast or brand requirement exists.
8. Color Accessibility:
  - Verify contrast for text/background pairs (WCAG AA at minimum) before adding new color tokens.
9. Dark Mode / Theming (Future Ready):
  - Introduce variant scopes (e.g. `[data-theme='dark'] { --color-bg: ... }`) rather than rewriting utility classes.

### Example
```css
@import "tailwindcss";
@theme {
  /* Spacing */
  --spacing-0-125r: 0.125rem;
  --spacing-0-3125r: 0.3125rem;
  --spacing-2-5r: 2.5rem;
  /* Colors */
  --color-button-blue: #aaaaaa;
  --color-charleston-green: #bbbbbb;
  --color-gainsboro: #cccccc;
}
```

### Introducing a New Token
1. Search existing tokens to avoid duplication.
2. Add to `@theme` with consistent prefix (`--spacing-`, `--color-`, etc.).
3. Reference via Tailwind utility (e.g. `class="text-[--color-brand-primary]"` or custom plugin mapping if needed).
4. Add usage in a component and ensure lint passes.
5. (Optional) Document in a design system changelog.

### Pitfalls to Avoid
- Adding raw pixel values repeatedly instead of a shared token.
- Over‐granular spacing scale (avoid fractional chaos beyond actual design need).
- Semantic misalignment (naming a token after current hex instead of its intent).

> Consistent theme tokens reduce refactor cost and enable future theming (e.g., regional branding) with minimal churn.

## Coding Guide
This workflow keeps feature delivery incremental, reviewable, and quality‑gated.

1. Create a Plan Issue: Capture the feature/problem statement and perform a brief system / impact analysis.
2. Decompose Into Task Issues: Split the plan into small, independently reviewable task issues. Link each task back to the plan issue.
3. Plan Review: Get the plan issue reviewed (PM / supervisor / peer). Proceed only after alignment.
4. Start a Task: Open the task issue, click "Create merge request". This creates a draft MR and a branch (named from the issue title or ID).
5. Keep It Draft: Do not assign reviewers or remove "Draft" until the implementation is complete and the pipeline is green.
6. Checkout Locally: `git fetch` then `git checkout <branch-name>` to begin implementation.
7. Label Progress: Add the `Implement::In progress` label to the task issue.
8. Add/adjust unit & component tests to target ≥ 80% coverage for changed/new code (aligns with SonarQube gate).
9. Run Local Quality Checks: `pnpm lint` + `pnpm test:unit` before first push; fix issues early (faster than waiting for CI).
10. Push Branch: Trigger CI/CD (lint, build, tests, SonarQube scan).
11. Address Failures: Fix failing tests, lints, type errors, or SonarQube findings. Keep commits logical (you may squash on merge if policy allows).
12. Request Review: Remove "Draft" from MR title, assign reviewer(s), switch labels: remove `Implement::In progress`, add `Implement::Review`.
13. Incorporate Feedback: Respond with focused commits. Avoid force‑push rewriting history after review starts (unless squashing stale WIP commits by agreement).
14. Merge: After approvals + green pipeline + quality gate pass, merge the MR using the team's approved strategy (merge commit / squash / rebase).
15. Close & Update: Close the task issue. If all tasks under the plan are done, close the plan issue and note outcomes / follow‑ups.

### Additional Guidelines
- Prefer smaller MRs (easier & faster to review).
- Update or add tests whenever logic changes (no untested branches).
- Keep `frameworkBinding/` changes isolated from UI code when possible.
- Promote shared logic to hooks or utils only after a second usage appears (avoid premature abstraction).

### Labels Summary
- `Implement::In progress`: Active development.
- `Implement::Review`: Awaiting/under code review.
- (Add more labels as process evolves: e.g., `Blocked`, `Needs QA`).

### Quality Checklist Before Removing Draft
- All lint commands pass (no new warnings > allowed threshold).
- Tests pass locally and in CI; coverage ≥ required gate.
- No TODO/FIXME left untracked (convert to issues if necessary).
- Sensitive / integration code isolated (e.g., provider wiring in `frameworkBinding/`).

Following this checklist reduces review churn and speeds up integration.

## Related Documentation
Fill in or replace the placeholders with internal/external doc links:

- ESLint (official): [Eslint](https://eslint.org)
- ESLint internal guidelines: [Eslint Guidelines](https://eslint.org/docs/latest/rules/)
- Prettier (official): [Prettier](https://prettier.io)
- Prettier formatting decisions: [Prettier Guidelines](https://prettier.io/docs/configuration)
- Tailwind CSS (official): [TailwindCSS v4](https://tailwindcss.com/docs/installation/using-vite)
- React Router (official): [React Router Home](https://reactrouter.com/home)

## 5. Solution Validation & Research Discipline
Before implementing a fix or feature, validate the approach:

1. Cross-Reference Sources: Never rely on a single answer (including AI output). Compare with:
  - Official docs / specifications (e.g., MDN, W3C specs, TypeScript handbook, React docs)
  - Reputable community threads (StackOverflow accepted answers with recent activity)
  - GitHub Issues / Discussions in the library's repo (look for maintainer comments)
  - CHANGELOG / release notes for breaking or newly added behaviors
2. Reproduce First: Create a minimal reproduction (small component / sandbox) before altering core code.
3. Prove Correctness: Add or adjust tests that fail before the change and pass after (unit, component, or e2e as appropriate).
4. Check Side Effects:
  - Performance (avoid unnecessary re-renders, large bundle additions)
  - Accessibility (ARIA roles, keyboard paths)
  - Internationalization (string externalization)
  - Theming / styling consistency (Tailwind tokens + design variables)
5. Prefer Specs over Opinion: When sources conflict, defer to the formal spec or the library’s official documentation.
6. Document Edge Cases: If adopting a workaround, add a code comment with links to the upstream issue(s) and a TODO to re-evaluate.
7. Security & Stability: For dependency usage patterns, scan for known CVEs or deprecations; avoid patterns discouraged in maintainer advice.

Quick Checklist Before Commit:
```
☑ Minimal reproduction created (local or draft test)
☑ Multiple sources consulted (not a single AI response)
☑ Tests added/updated and passing
☑ No regression in lint/type/coverage gates
☑ Linked references (issues/spec) in code comment if non-obvious
```

Practicing disciplined validation reduces rework, avoids cargo-cult coding, and builds long-term maintainability.

## Tips
### Playwright UI Mode (Interactive E2E Debugging)
Run E2E tests in UI (watch) mode so you can edit test files and immediately re-run:
```
pnpm run test:e2e --ui
```
Explanation:
- Passing `--ui` to the underlying `playwright test` command defined in the `test:e2e` script.
- You can modify test files and re-run them from the Playwright UI panel without restarting.
- If you change source (application) code that requires a rebuilt artifact, stop the UI session and run the command again so Vite rebuilds and Playwright reloads.

> Add more tips here (coverage merging, focused test patterns, debugging network, etc.) as the team discovers useful workflows.

 # Integrate Figma with Development

This project supports turning approved Figma designs into production-ready JSX that uses Tailwind utilities defined in our design system.

## Design system requirement

- All Figma design files must use this design system:
  - https://www.figma.com/community/file/1396871475145157858
- This system maps Tailwind CSS utilities into Figma variables/styles. Using it ensures exported code applies the correct Tailwind classes to the intended HTML elements and keeps tokens consistent with our implementation.

## Export flow (Builder.io – Figma to Code)

1) In Figma
	- Select the frame/component to export.
	- Click on the menu, selecting "Plugins" => "Builder.io - Figma to code ...".
	- Choose “Classical Export”.
	- Follow the on-screen steps.

2) In the repo (this project)
	- The plugin will show an npm command to run and any prompts to complete code generation.
	- Run that command in the repository (or the app package) as instructed by the plugin and answer prompts to generate JSX.
	- You should follow the repository's coding guideline to reorganize, rearrange all the generated codes into reusable modules and place them in proper places.

3) Post‑export review and integration
	- Verify Tailwind classes are minimal and correct; remove unused/duplicate classes.
	- Prefer semantic HTML; replace generic containers with existing UI primitives (e.g., HeroUI components) when it reduces code and maintains semantics.
	- Extract repeating blocks into small functional components with clear props.
	- Ensure responsiveness matches the Figma spec; check at key breakpoints.
	- Add alt text for images and aria attributes for interactive elements.
	- Place assets in `apps/siteV2/src/assets/` and import them relatively when needed.

## Quality checks before commit

- Build locally and fix any type/lint issues.
- Add or update unit tests where logic is added (layout-only code typically needs smoke tests or visual checks).
- Run Lighthouse to confirm no regressions in CLS/LCP; validate no FOUC.
- Ensure strings go through i18n if they are user-facing and translatable.

