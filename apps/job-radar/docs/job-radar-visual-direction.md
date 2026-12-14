# Job Radar: Apple HIG-Inspired Visual Direction

Last updated: December 11, 2026
Scope: visual direction and reading hierarchy for the existing data and actions. Keep the floating bottom navigation and appearance selector because they were selected as product requirements.

## Official references

- [Apple HIG: Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles)
- [Apple HIG: Layout](https://developer.apple.com/design/human-interface-guidelines/layout)
- [Apple HIG: Materials](https://developer.apple.com/design/human-interface-guidelines/materials)
- [Apple HIG: Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables)
- [Apple HIG: Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)
- [Apple HIG: Typography](https://developer.apple.com/design/human-interface-guidelines/typography)
- [Apple HIG: Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode)

## Direction

The experience should feel like a productivity app from the Apple ecosystem: immediate to read, familiar to control, set in system typography, precisely aligned, and spaced clearly by group. Apply Human Interface Guidelines principles without copying a specific Apple product screen.

## Hierarchy and composition

1. A compact top bar groups the brand, privacy state, time, and refresh action.
2. The heading puts “Opportunities” and the pending count first. Search cadence stays secondary.
3. Metrics form a typographic band without individual cards, separated by fine dividers. The radar visualization is secondary to pending count and best match.
4. Search, work arrangement, and review state share a control bar.
5. The main area uses a list and detail inspector. The list supports scanning opportunities; the inspector shows information, evaluation, and actions for the selected item.
6. Floating navigation keeps four sections with an icon and label. Appearance uses an explicit segmented “Light / Dark” control with sun and moon icons.

## Spacing and detail grouping

- Use an 8, 12, 16, 20, 24, and 32 px spacing scale.
- Salary, confidence, and publication date are separate cards with visible gaps and enough padding around each label and value.
- “The opportunity,” “Matches,” and “Gaps” each have their own margins and internal padding. The Matches and Gaps cards also have visible space between them.
- Keep content surfaces opaque and text contrast readable. Limit blur to floating navigation and tools.
- Give buttons, fields, and controls clear hit areas, visible focus states, and accessible labels.

## Color, typography, and responsive behavior

- Light appearance: grouped gray background, white surfaces, dark text, and system blue for selection and actions.
- Dark appearance: black background, charcoal elevated surfaces, and adapted blue accents.
- Green indicates an active search. Do not use color as the only way to show selection or status.
- Prefer the system font stack. Use 15–16 px for reading text and 13–14 px for secondary metadata.
- On small screens, reorder the summary, arrange metadata in two columns, and stack the list and detail views. The dock may compact the appearance labels while preserving accessible names.

## Review criteria

- No text should touch a card edge.
- The three detail metadata cards and evaluation cards need both inter-card gaps and internal padding; padding does not replace spacing between cards.
- The appearance control should be only as wide as its options, with each icon next to its label.
- Avoid decorative gradients, glow effects, translucent content panels, excessive corner radii, and inherited components kept by inertia.
