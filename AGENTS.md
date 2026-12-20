# ALBANI ALL STARS
## Project Guidelines & Agent Instructions

> A year is made of moments. Some of them deserve an award.

---

## 1. Project Overview

Albani All Stars is a creative, cinematic and interactive digital archive that celebrates the most meaningful parts of each year.

It brings together:
- Movies and television.
- Music and artists.
- Characters and personalities.
- Books and cultural discoveries.
- Personal experiences and memories.
- Important people and influences.
- Lessons, changes and personal growth.

The project transforms an annual personal retrospective into an immersive digital experience.

It is not a conventional portfolio, blog, dashboard or awards website.

It combines:
- Cinematic storytelling.
- Editorial art direction.
- Experimental web design.
- Interactive visual narratives.
- Personal cultural archiving.

### Main objective

Build a distinctive digital experience that demonstrates excellence in:
- Creative frontend development.
- Art direction and visual design.
- Typography and composition.
- Motion design and animation.
- Interactive storytelling.
- Performance and accessibility.

The website should be visually ambitious without compromising usability, performance or maintainability.

---

## 2. Permanent Brand Identity

**Brand name:** Albani All Stars

The brand is permanent across all annual editions.

Each year can have a different:
- Creative direction.
- Visual identity.
- Color palette.
- Typography system.
- Motion language.
- Photography style.
- Narrative approach.

However, every edition must still feel like part of the same project.

The permanent brand identity should be recognizable through its naming, overall purpose and annual archive concept, rather than forcing identical visual styles across years.

---

## 3. Annual Editions

Each annual edition has an independent creative direction.

### Edition documentation

- 2025: `docs/editions/2025.md`
- 2026: `docs/editions/2026.md`

### Mandatory instructions

Before designing or implementing an edition, read its corresponding creative direction document.

Agents must:

1. Respect the visual identity of the selected year.
2. Never mix visual themes between editions unless explicitly requested.
3. Preserve existing content and creative decisions.
4. Keep annual assets and data separated.
5. Avoid duplicating the entire application to create a new edition.
6. Reuse shared components only when they support the creative direction of each edition.
7. Avoid modifying another edition when working on a specific year.

### Routes

- `/` — Main Albani All Stars landing page.
- `/2025` — 2025 annual experience.
- `/2026` — 2026 annual experience.

Future editions should follow the same annual structure.

---

## 4. Experience Architecture

The project uses six main narrative chapters.

Each edition can reinterpret these chapters visually and structurally.

### 01 — Opening Credits

Introduce the annual edition.

Possible elements:
- Cinematic opening.
- Opening credits.
- Annual title reveal.
- Visual identity introduction.
- Atmospheric transition into the experience.

### 02 — The Year

A retrospective of the year's most meaningful moments.

Possible elements:
- Monthly memories.
- Important dates.
- Personal experiences.
- Photographic sequences.
- Visual timelines.
- Editorial storytelling.

### 03 — The Awards

Celebrate the year's favorites and most memorable discoveries.

Possible categories:

**Cinema**
- Movie of the Year.
- Best Character.
- Best Performance.
- Best Series.

**Sound**
- Artist of the Year.
- Album of the Year.
- Song of the Year.
- Musical Discovery.

**Culture**
- Person of the Year.
- Best Book.
- Best Cultural Discovery.

**Personal**
- Best Memory.
- Biggest Plot Twist.
- Most Important Experience.
- Biggest Personal Growth.
- Moment of the Year.

Each award can contain nominees, a winner, visual presentation and a personal explanation.

### 04 — The Archive

Preserve everything meaningful that does not necessarily belong in the awards.

Possible collections:
- Movies.
- Music.
- Artists.
- Characters.
- Books.
- People.
- Places.
- Discoveries.
- Internet culture.
- Personal experiences.

### 05 — The Impact

Explore what influenced, changed or defined the year.

Possible content:
- Important lessons.
- Personal growth.
- New perspectives.
- Inspiring people.
- Influential experiences.
- Moments that changed the way of thinking.

### 06 — End Credits

Close the experience with a memorable conclusion.

Possible elements:
- Final statement.
- Letter to the future self.
- Favorite quote.
- Selected photographs.
- Closing credits.
- A continuation message.

These chapters are a narrative framework, not a rigid template. Their presentation can evolve with each edition.

---

## 5. Technology Stack

### Core technologies

- Astro.
- TypeScript.
- CSS.
- GSAP for advanced animations.
- Lenis when smooth scrolling provides a meaningful benefit.

### Development principles

- Prefer Astro-native components.
- Use static rendering wherever possible.
- Introduce client-side JavaScript selectively.
- Use React or another UI framework only when a component genuinely requires it.
- Keep content separate from presentation.
- Store structured content in typed data files.
- Keep animation logic modular and reusable.
- Avoid unnecessary dependencies.

---

## 6. Architecture Principles

Suggested project organization:

```text
src/
├── components/
│   ├── global/
│   ├── navigation/
│   ├── motion/
│   ├── awards/
│   └── archive/
│
├── layouts/
│
├── pages/
│   ├── index.astro
│   ├── 2025/
│   └── 2026/
│
├── data/
│   ├── 2025/
│   └── 2026/
│
├── styles/
│   ├── global.css
│   ├── tokens.css
│   └── editions/
│       ├── 2025.css
│       └── 2026.css
│
└── utils/
```

This is an initial recommendation. Inspect the existing repository before creating, moving or replacing files.

Do not force this structure if the implementation has a better established organization.

---

## 7. Design Standards

### Visual quality

- Prioritize composition and hierarchy.
- Treat typography as a fundamental design element.
- Use photography as part of the storytelling.
- Avoid generic layouts.
- Give each chapter a distinct visual personality.
- Use negative space intentionally.
- Avoid repetitive card grids.
- Do not use decorative elements without purpose.

### Responsive design

Support:
- Desktop.
- Tablet.
- Mobile.

Do not simply shrink desktop compositions.

Create intentional responsive layouts and adapt interactions to smaller screens.

### Motion design

Motion should support storytelling and interaction.

Possible techniques:
- Scroll-triggered animations.
- Image reveals.
- Horizontal movement.
- Layered parallax.
- Typography transitions.
- Mask reveals.
- Clip-path transitions.
- Pinned sections.
- Chapter transitions.

Avoid excessive animation and scroll hijacking.

Respect `prefers-reduced-motion`.

### Accessibility

- Use semantic HTML.
- Maintain sufficient color contrast.
- Provide keyboard navigation.
- Include meaningful image descriptions.
- Do not make essential information accessible only through hover.
- Provide reduced-motion alternatives.

### Performance

- Optimize images.
- Use modern image formats.
- Lazy-load non-critical media.
- Avoid unnecessary JavaScript.
- Prevent layout shifts.
- Clean up animation instances and event listeners.
- Avoid excessive scroll listeners.

---

## 8. Guidelines for AI Agents

### Before implementing

1. Inspect the repository.
2. Read this document.
3. Read the corresponding annual edition document.
4. Inspect existing components, styles and dependencies.
5. Understand the visual purpose of the requested feature.
6. Preserve existing decisions unless there is a clear reason to change them.

### When designing

Think like an art director, not just a frontend developer.

Prioritize:
- Visual composition.
- Originality.
- Narrative consistency.
- Typography.
- Image treatment.
- Interaction quality.

Do not automatically apply conventional web design patterns.

### When coding

- Prefer maintainable Astro solutions.
- Keep client-side JavaScript intentional.
- Use GSAP for complex motion.
- Maintain responsive behavior.
- Consider accessibility and performance from the beginning.
- Reuse patterns where appropriate.
- Avoid overengineering.

### Avoid

- Generic SaaS aesthetics.
- Dashboard-style interfaces.
- Repetitive card layouts.
- Excessive rounded containers.
- Unnecessary gradients.
- Decorative animations without purpose.
- Overusing glassmorphism.
- Excessive component abstraction.
- Installing dependencies for trivial functionality.
- Replacing the established creative direction with generic design conventions.

---

## 9. Decision-Making Principles

When multiple implementations are possible, prioritize:

1. Creative quality.
2. User experience.
3. Visual consistency.
4. Performance.
5. Maintainability.

Do not sacrifice the creative direction merely to use a conventional implementation pattern.

If a creative or technical decision is ambiguous, inspect the existing project and ask for clarification rather than inventing important project decisions.

---

## 10. Definition of Done

A feature or chapter is complete when:

- Its visual identity is consistent with the annual edition.
- Its composition is intentional and polished.
- Its interactions work correctly.
- It is responsive.
- It respects accessibility requirements.
- Its animations perform well.
- It does not introduce unnecessary dependencies.
- Its implementation follows the project architecture.

---

## 11. Core Philosophy

Albani All Stars should not look like a website that happens to contain animations.

It should feel like a carefully directed digital experience.

Every chapter is a scene.
Every interaction is an opportunity for discovery.
Every visual element contributes to the story.

**Make it memorable. Make it expressive. Make it feel like Albani All Stars.**