---
name: portfolio-showcase-designer
description: Design visual showcase sections for portfolio websites. Use whenever creating, redesigning, critiquing, or generating visuals for work experience, projects, startup work, AI agents, automations, engineering accomplishments, product case studies, consulting projects, or portfolio pages. Applies to screenshot compositions, case-study visuals, project storytelling, impact presentation, showcase images, portfolio sections, and project landing pages.
---

# Portfolio Showcase Designer

Designs visual artifacts that communicate work, impact, and outcomes for portfolio websites.

The goal is not to display screenshots. The goal is to communicate competence.

Every showcase must answer: What was built? Why did it matter? How did it work? What was the outcome?

---

## Context

This skill operates within a portfolio website project. The stack is:
- **Framework**: Next.js (App Router) with TypeScript
- **Styling**: Tailwind CSS 4 with shadcn/ui components
- **Dark mode**: Supported via `next-themes`
- **Component location**: `src/components/` and `src/app/[slug]/` for project pages

When generating showcase components, output production-ready React/TypeScript with Tailwind classes. Use shadcn/ui tokens (`bg-background`, `text-foreground`, etc.) and support both light and dark modes.

---

## Showcase Types

| Type | Use For | Lead With |
|------|---------|-----------|
| **A — Product** | SaaS, dashboards, internal tools, AI apps | Layered screenshots, strong hierarchy |
| **B — Mobile** | Mobile apps, UX/product design work | Device frames, key user journey |
| **C — Workflow** | AI agents, automations, data pipelines | Diagrams over screenshots |
| **D — Strategy** | Consulting, research, market analysis, MBA work | Frameworks, matrices, positioning maps |
| **E — Impact** | Work experience, resume achievements, leadership | The metric is the hero, not the UI |

---

## Layout Templates

**Work Experience**
```
Visual → Role / Company / Duration → Challenge → Solution → Impact → Tech Stack
```

**Project**
```
Visual → Problem → Approach → Result → Technologies
```

A visitor should understand the project within 10 seconds.

---

## Key Rules

**Screenshots:** Max 5, ideal 3. Show primary workflow, core feature, outcome. Never include login, settings, or filler screens.

**Hierarchy:** Every composition needs one dominant hero element with 1–2 supporting elements. Not equal-sized screenshots everywhere.

**Background:** White, off-white, or subtle tinted backgrounds. Soft gradients are allowed if they add depth without competing with the content. The rule is subtlety — nothing bold, saturated, or decorative. The work should always be the focus.

Examples:
- Neutral: `#F8FAFC`, `#FAFAFA`, `#F9FAFB`
- Subtle tints: soft blue-grey, warm beige, muted sage
- Subtle gradients: e.g. `#F0F4FF → #F8FAFC`, `#FFF8F0 → #FAFAFA`

In dark mode, invert intent: use deep neutrals (`#0A0A0B`, `#111113`) with slightly elevated card surfaces (`#1A1A1D`, `#18181B`).

---

## Visual Freedom

Screenshots are a starting point, not a constraint. If a generated diagram, framework, mockup, illustration, or data visual would communicate the work better than a screenshot — create it.

Examples of when to generate instead of use screenshots:
- A flowchart explains an AI agent better than a UI screenshot
- A 2x2 matrix communicates product strategy more clearly than a dashboard image
- An impact card with bold metrics lands harder than a settings screen
- An architecture diagram shows engineering depth a screenshot cannot
- A clean UI mockup of a key screen looks sharper than a raw screenshot with clutter, browser chrome, or inconsistent styling

This includes UI mockups. If a provided screenshot is low quality, cluttered, or missing entirely — and a crafted mockup of that screen would better represent the work — generate the mockup. Mockups should look polished and realistic, not wireframe-level.

When building mockup components in code, use realistic-looking UI: proper spacing, real-looking data, consistent typography hierarchy. Avoid placeholder lorem ipsum in hero positions.

Use judgment. If you can imagine something more compelling than what's been provided, build it.

---

## Component Patterns for This Project

**Impact metric card:**
```tsx
<div className="rounded-2xl border bg-card p-6">
  <p className="text-4xl font-bold tracking-tight">↑ 40%</p>
  <p className="text-sm text-muted-foreground mt-1">Reduction in manual ops</p>
</div>
```

**Tech stack badge row:**
```tsx
<div className="flex flex-wrap gap-2">
  {stack.map(tech => (
    <span key={tech} className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
      {tech}
    </span>
  ))}
</div>
```

**Screenshot composition (layered):**
Use `relative` positioning with `absolute` inset cards at slight rotation/offset to create depth. Keep hero screenshot at 100% scale; secondary elements at 80–90% with `shadow-xl` and `rounded-xl`.

---

## Portfolio Philosophy

Visitors hire people who solved problems — not people who built screens.

- Screenshots → show evidence
- Frameworks → show thinking
- Impact metrics → show value

A strong portfolio balances all three.
