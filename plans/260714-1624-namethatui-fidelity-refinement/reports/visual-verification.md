# Visual Verification

Date: 2026-07-14

## Production Captures

The evidence suite waits for local fonts, promotes lazy images only inside the capture page, waits for image decode, and disables nonessential motion. The first dev-server pass was rejected because Astro's development toolbar appeared in the page; every artifact below was recaptured from a fresh production build and preview.

| Width | Light | Dark | Reviewed result |
| --- | --- | --- | --- |
| 320px | [home](./visuals/home-320-light.png) | [home](./visuals/home-320-dark.png) | Single-column profile/panels/projects/posts; mobile controls and all content remain inside the viewport. |
| 768px | [home](./visuals/home-768-light.png) | [home](./visuals/home-768-dark.png) | Centered 360px profile, two lower dashboard panels, one project column with content-safe 44/56 cards. |
| 1280px | [home](./visuals/home-1280-light.png) | [home](./visuals/home-1280-dark.png) | 720px hero, 360px/flexible dashboard, two project columns, and 72px section cadence match the approved composition. |

Desktop clips: [header light](./visuals/header-1280-light.png), [header dark](./visuals/header-1280-dark.png), [profile light](./visuals/profile-1280-light.png), [profile dark](./visuals/profile-1280-dark.png), [projects light](./visuals/projects-1280-light.png), [projects dark](./visuals/projects-1280-dark.png).

## Interaction and Reflow Evidence

- Automated keyboard coverage proves skip-link focus, search Escape/opener restoration, mobile disclosure Escape/summary restoration, theme state synchronization, and one project CTA per card.
- Header edge-click tests prove the 44px Search/Theme activation boxes while computed assertions preserve 210×34px and 34×34px inner chrome.
- The 640px 200% reflow proxy has no horizontal overflow, keeps one project column, stacks each card, and preserves 44px CTA height.
- Six-cell internal-bound assertions cover profile cards, project content/media/images/tags/CTA, and contained image decoding.
- Root introduction navigation is verified from `/` and an article route with sticky-header-safe placement.

No automated WCAG-conformance claim is made. The reviewed evidence covers semantic names, keyboard/focus flows, contrast token roles, reflow, alt text, and bounds; assistive-technology testing remains outside this scoped visual refinement.

## Intentional Deviations from the Demo

- Repository records own facts: the verified author introduction/highlights and four real project descriptions are longer than the demo copy.
- Repository order remains GoClaw, MultiClaude, Sapo MCP, Pancake MCP instead of the demo's order.
- The featured preview uses the newest non-draft fixture because no post is explicitly featured. Fixture replacement remains an executable launch prerequisite and this preview is not production editorial approval.
- Contact remains available through the profile CTA and footer while header taxonomy uses `Giới thiệu`.
