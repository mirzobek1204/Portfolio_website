# Portfolio 3.1 verification

The production build generates eight project entries. Run the tests in the README with the local server running. Browser screenshots are from Chrome, using CSS viewport sizes and emulated touch.

## Review guide

- [Desktop](desktop.png) · [Mobile](mobile.png) · [Light](light.png) · [Narrow](320.png) · [Tablet](768.png)
- [Project list](projects.jpg) · [Mobile projects](projects-mobile.jpg) · [Case study](case.jpg) · [Skills](skills.jpg)
- [Playground](playground-1440.jpg) · [Mobile playground](playground-390.jpg)

The Node suite checks project records, résumé score exclusions, sample prices and filters, three grid searches, five sorting generators and neural calculations. The browser suite measures overflow, samples accessibility with axe, checks the Urgench display against Asia/Tashkent and exercises both themes, menus, history, copy actions, downloads, experiments and project demos.

During review, Chrome also opened the profile destinations in isolated tabs with the outgoing requests intercepted locally. A browser navigation event confirmed the email URI. No message was sent. Touch events moved the start and flag and drew a continuous line while the window scroll position stayed fixed.

The screenshot provenance and demo limitations are in [the project review](PROJECTS.md). The archived Lighthouse report below describes the previous release.

---

# Portfolio 3.0 verification

Tested locally on Windows on 21 December 2026 with Node 26.15, Chrome 159 and Playwright 1.57. The initial local build passed its original browser suite before the redesign.

## Review passes

1. **Design** — Reviewed the name, geometric M, network, project screens, light theme and narrow widths. Adjusted letter spacing, menu spacing, the player crop and price controls.
2. **Interaction** — Fixed a selector that prevented startup, corrected the keyboard shortcut’s accessible name and simplified the narrow Python example. Checked dialogs, deep links, focus restoration, browser history and the mobile menu.
3. **Engineering** — Separated the circuit graphic from the small animated signal overlay, removed opacity changes that reduced text contrast and checked local assets, fonts, links and the generated résumé.

## Coverage

- The static build and four Node tests passed. The site uses JavaScript modules with no TypeScript compilation step.
- Playwright checked geometry at 320, 360, 375, 390, 393, 412, 430, 480, 640, 768, 820, 1024, 1280, 1440, 1536, 1920 and 2560 CSS pixels, plus 568 × 320, 812 × 375, 844 × 390 and 932 × 430.
- The interaction suite passed at 320, 390 and 1440. It exercised navigation, active links, themes, palettes, project filters, all eight case studies and previews, keyboard controls, downloads and clipboard copying.
- The separate smoke test exercised rotation, pause, menu dismissal, system theme selection, pointer input, the Meta shortcut, clipboard denial, PDF download and local resource responses. No console errors or failed requests were recorded in this run.
- Axe reported zero violations in the tested dark and light pages, mobile navigation, command palette, sample case study and printable résumé. These are automated checks in Chrome. Physical phones, assistive technologies and other browser engines were outside this run.
- A4 PDF text extraction returned a single page with eight hyperlink targets matching the Word and HTML versions. Checked the rendered PDF and DOCX preview. Exam names appear without results.
- Public link checks returned HTTP 200 for every included web destination except LinkedIn. The owner’s GitHub profile and previous website agree on its URL. LinkedIn returned 999 to automated requests.

The [Lighthouse report](lighthouse.json) contains local mobile and desktop measurements, remaining diagnostics and timestamps. Performance can vary with system load and hosting.

## Captures

[Dark desktop](desktop.png) · [Light desktop](light.png) · [Phone](mobile.png) · [Menu](menu.png) · [320 px](320.png) · [Tablet](768.png)

[Projects](projects.jpg) · [Case study](case.jpg) · [About](about.jpg) · [Skills](skills.jpg) · [Education](education.jpg) · [Résumé](resume.jpg) · [Contact](contact.jpg)

[Full desktop](desktop-full.jpg) · [Full mobile](mobile-full.jpg) · [Full narrow mobile](320-full.jpg) · [Full tablet](768-full.jpg)
