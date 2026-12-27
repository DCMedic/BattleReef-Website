# DESIGN.md | BattleReef.com

Baseline: Design Quality Gate v1.0
Primary profile: marketing
Secondary profiles: content

## Project-specific design contract
These decisions govern the public website and preserve its approved visual identity.
- Audience and critical tasks: aquarium and aquaculture operators, researchers, engineers, and collaborators; understand the platform, inspect implementation, and initiate relevant contact.
- Platform, framework, brand, and existing component library: React 18 / Vite, Cloudflare static routes; lucide icons and existing CSS. Only canonical transparent v2 logos from public/brand via BrandLogo; no hue, brightness or saturation changes, light logo panels, cropping, or obsolete exports.
- Token source, type ramp, palette, density, and layout grid: existing navy/ice/cyan palette, semantic CSS variables and responsive 4/8 rhythm; system sans for reading and mono for technical metadata. Content width 1280px, prose 65–72ch, fluid card grids.
- Supported sizes, breakpoint behavior, navigation, and safe areas: 320–1920+ CSS px; collapse navigation by 1100px and stack content at content-driven breakpoints; allow wrapping, preserve focus, use 44px minimum interactive heights, use a shared header/footer.
- Accessibility, states, localization, and input methods: WCAG 2.2 AA target, skip link, current-page semantics, visible focus, keyboard/touch disclosure with Escape, reduced motion and readable contrast. English only; no invented production metrics.
- Routes/screens, render commands, test fixtures, and screenshot review matrix: all nine route-manifest entries plus 404; npm ci, npm run build, npm run verify, npm run preview; inspect actual full-page and viewport screenshots at 320, 390, 768, 1024 and 1440px; check disclosure, keyboard, navigation, mail link and 200% text scaling.
- Public product presentation: distinguish the software implementation, unreleased hardware engineering candidate, prospective concepts, and mobile beta candidate. Concept imagery must be labeled, depict no unverified specifications or noncanonical marks, and be accompanied by accessible product descriptions. Do not present concepts as manufactured products.
- Documented exceptions with justification and test: none recorded

## Selected profiles
### marketing
Marketing, landing, portfolios, public informational websites: focus first viewport on audience, proposition, and meaningful CTA. Use purposeful photography or illustration, readable content widths, fluid section rhythm, trust evidence only where substantiated. Avoid generic oversized hero with filler. Mobile: reading order, meaningful crop, accessible nav, CTA and forms. Verify full page, nav, conversion flow.

## Common standard (project baseline)
# Common design standard v1.0
Reviewed 2026-12-25. Use as a baseline, then adapt to the project's actual platform and conventions. MUST = required unless a documented applicable constraint prevents it; SHOULD = strong default. Numbers below are synthesized defaults unless explicitly attributed, and existing platform or project tokens take precedence. For nonvisual projects apply structure, consistency, accessibility of human-facing output, and verification, not web pixel rules.

## Contents
1. Planning and constraints
2. Spatial system
3. Hierarchy and typography
4. Components and content
5. Responsive and platform adaptation
6. Accessibility and interaction
7. Implementation and verification
8. Source rationale

## 1. Planning and constraints
- MUST read DESIGN.md before every frontend creation/edit, including component, CSS, theme and UI-affecting code. Establish it first when absent. Record target audiences, task priorities, framework, supported sizes, visual language, tokens, layout model, accessibility targets, states, and verification plan.
- Preserve user-specified design direction and platform conventions; distinguish transferable principles from brand-specific aesthetics. Document exceptions with why, scope, and test.
- Choose the main task, reading order, primary action, key content and secondary content before composing; simplify rather than decorate.
- Define content dimensions and behavior at narrow and wide widths, including error/empty/loading states and real content. Reuse established patterns and avoid arbitrary one-offs.

## 2. Spatial system
- MUST use semantic design tokens or existing framework spacing primitives; use a 4-unit base and an 8-unit macro rhythm when starting fresh. Default logical units: 0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96; larger 128/160 only where intentional. 2/6/10 may be optical micro-adjustments, not arbitrary defaults. In web, map to rem where scaling is appropriate; native points/dp rather than physical pixels. Borders are not spacing.
- Choose smaller gaps for related elements (4-8), 12-24 for component padding and groups, 32-80 for sections; use appropriate compact/comfortable density, not uniform gaps everywhere. Ensure a heading is closer to its content than to preceding content. Use predictable repeated rhythm; whitespace is functional and should not create dead zones.
- Use parent-owned stack/grid gaps and container padding; avoid conflicting child external margins. Use CSS logical properties and intrinsic sizing, minmax(0, 1fr), min-width:0 where needed; reserve absolute positioning for deliberate overlay/artwork.
- Establish alignment anchors, consistent gutters, shared leading/trailing edges, and baseline alignment for peers. Align icons optically with text, numeric comparison values on a shared axis, and controls with their labels. Center only when it serves focus or composition. Avoid accidental misalignment from nested padding.
- Use a suitable grid: single manuscript column for reading, modular grid for repeated tiles, 12-column for flexible web composition or native 24-grid if adopting Ant. Default responsive gutter 16 compact, 24 medium, 24-32 expanded; content margins 16 compact, 24 medium, 32+ expanded, adapted to available width. Choose fixed, fluid, or hybrid containers based on use; let columns resize before redefining layout. Define max widths for readable content, not necessarily dashboards. Default prose measure 45-75 characters, roughly 65ch; adapt to font/language. Avoid unnecessary horizontal scrolling.

## 3. Hierarchy and typography
- Use a clear primary heading, secondary headings, body, and supporting metadata with meaningful semantic order. Rank content by task priority, not visual decoration. Use size, weight, contrast, position, spacing, and grouping in concert.
- Start with existing type ramp; new web default body 1rem, comfortable 1.5 line-height; headings scale fluidly within reasonable bounds; avoid tiny secondary text or unclear contrast. Use tabular numerals for comparable metrics. Let text wrap and containers grow; do not hardcode heights around dynamic labels.
- Establish contrast and color roles for text, background, surface, border, action, status, focus and disabled. Color alone cannot carry meaning; pair with labels or symbols. Use imagery to communicate, not substitute for actual content; use original/authorized assets and preserve aspect ratios.
- Group related content by proximity and consistent treatment. Distinguish controls from content, primary and secondary actions, and source/qualifier from claims. Remove redundant labels, meaningless numbering, badges, and filler copy. Use progressive disclosure, not hidden essential capabilities.

## 4. Components and content
- MUST support realistic content, long labels, translations, absent images, empty data, and loaded/error/disabled/focused states. Use reusable components with semantic markup and a stable visual contract. Document state-specific spacing and hierarchy.
- Pick appropriate navigation (tabs, rail, sidebar, top bar, drawer or overflow), not all at once. Maintain a clear active state, visible navigation path, and access to actions.
- Prefer clear button labels; avoid icon-only actions without accessible names. Choose one main action per task region; destructive actions distinct, confirmation where risk warrants it. Forms: visible labels, associated help/error, clear required status and validation; preserve inputs on errors. Tables: consistent column alignment, numeric right alignment where appropriate, meaningful headers and accessible overflow or alternative view.
- Avoid excessive nested cards, dividers, borders, shadows, and decorative surface layers. Add separation only when it communicates grouping, affordance, or priority.

## 5. Responsive and platform adaptation
- MUST adapt to actual available size, not device brand or orientation. Start compact; use content-driven breakpoints, container queries where appropriate, clamp/fluid values and platform size classes. Default web test classes 320/390 compact, 768 medium, 1024 intermediate and 1440 expanded; test at breakpoint +/-1 and wide/short landscape when relevant. Consider 1920+ for wide desktops.
- Use feed/grid, list-detail and primary+supporting pane as starting patterns. Reflow columns into stack; adjust spacing tokens, reposition, resize, progressively disclose or re-architect navigation/panes. Do not simply shrink desktop layouts. No feature loss on compact screens; provide equivalent access to hidden secondary content.
- Respect safe areas, browser chrome, notch, system bars, keyboard and dynamic window sizing. Use layout guides; reserve space for sticky headers/footers, avoid covering focused controls, and guard against keyboard obstruction. Treat scroll containment deliberately.
- Keep navigation, state, task continuity and reading order stable when resizing. Support text enlargement, localization expansion, RTL/logical direction, high contrast/light/dark where relevant; preserve image aspect and focal point.
- Use native platform conventions for iOS/iPadOS, macOS, Android, TV, watch, and spatial interfaces. Desktop windows must resize; TV needs focus/overscan clearance; wearables avoid crowded horizontal controls; spatial designs avoid collisions and excess depth.

## 6. Accessibility and interaction
- Project default: target WCAG 2.2 AA for applicable web content, verify against actual applicable requirements; do not claim conformance from a visual check alone. Aim for 4.5:1 ordinary text, 3:1 large text and relevant UI boundaries/focus, with standard-specific exceptions. Test keyboard order, visible focus, labels, screen reader semantics, and status announcements; avoid color-only or hover-only interactions.
- Prefer 44x44 CSS px/pt for touch controls where appropriate, 48dp Android; smaller desktop targets require sufficient spacing and applicable target-size accessibility requirements. Treat platform/scope exceptions explicitly. Test 200% text enlargement, narrow reflow (320 CSS px), reduced motion, and no loss of content.
- Provide perceivable error recovery, loading feedback, accessible navigation and modal focus management. Preserve focus after changes and return it on closing dialogs. Never create fake/inert controls.
- No new visual effect should compromise readability, performance, accessibility, or safety. Use the least complex design that accomplishes the task.

## 7. Implementation and verification
- Centralize tokens (variables/theme), use composable stacks/grids, document layout intent, avoid magic numbers and fragile absolute offsets. Check shared components on all impacted routes. Keep semantics and state separate from presentation; run project lint/type/build/tests.
- For actual renders, capture viewport and full-page images for changed routes and important states. Use trusted local/authorized previews, real browsers or simulators, realistic fixtures, and wait for fonts/images and relevant data. Use screenshot evidence, not design mockups.
- Inspect screenshots: (a) alignment: shared edges, baselines, balanced inset and peer gutters; (b) whitespace: tight related groups, distinct sections, no unnecessary voids or crowding; (c) hierarchy: obvious starting point and action, text order, contrast, no redundant decoration; (d) mobile: coherent stacking and reachable navigation/actions, no horizontal document overflow, clipping, overlapping, keyboard/safe-area obstruction, or tiny touch controls; (e) usability: readable labels, interaction states, focus; (f) integrity: images, tables, data, accessibility and content unchanged except intended changes.
- Examine long scroll regions at legible scale, include narrow/wide and affected breakpoints, keyboard/text-size and key states where applicable. Automated geometry/console checks are clues, not proof of visual quality or accessibility.
- Fix every in-scope defect and rerun capture/inspection until passed. Classify outcomes: PASS (all required surfaces tested and no known blocking defect), PARTIAL (some relevant states/targets unavailable), BLOCKED (no actual render or unresolved blocker). Record route/state, viewport, result, fixes and limitations. No fabricated evidence.
- Keep screen captures private and temporary unless requested. Never upload captures with private data to external services; use sanitized fixtures. Do not persist unrelated changes.

## 8. Source rationale
These six official layout/spacing articles were consulted; this standard is an original synthesis, not a reproduction or a claim that every vendor requires its defaults.
- Ant Design, Layout: https://ant.design/docs/spec/layout : consistent design canvas, adaptive side/top layouts, 8-unit rhythm, 24-column grid with gutters, communication of flexible regions and column spans.
- Atlassian Design, Spacing: https://atlassian.design/foundations/spacing : tokenized 8-based scale with smaller fractional increments; spacing establishes proximity, equivalence, emphasis, rhythm, and optical balance. Prefer semantic layout primitives.
- IBM Carbon, Spacing: https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview : small through large token increments, stack ownership, fluid space and breakpoint-specific token selection; intentional whitespace.
- Microsoft Fluent 2, Layout: https://fluent2.microsoft.design/layout : four-unit cross-platform spacing, icon alignment exceptions, multiple grid models, consistent alignment, responsive restructuring including position, size, flow and disclosure.
- Google Material 3, Canonical examples: https://m3.material.io/foundations/layout/canonical-examples/overview : feed, list-detail, supporting panes across size classes; scaffold regions and purposeful overlay layouts. Official indexed article text was available even though direct retrieval served a JavaScript shell.
- Apple HIG, Layout: https://developer.apple.com/design/human-interface-guidelines/layout : priority reading order, alignment, grouping/disclosure, actual available size classes, safe areas, adaptable typography, platform-specific layout constraints and previewing diverse configurations. Official Markdown version: https://developer.apple.com/design/human-interface-guidelines/layout.md.

