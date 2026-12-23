# Testing

## Automated checks

```bash
npm run lint
npm run build
npm run test:e2e
```

## What is covered

21 Playwright specs (42 runs across desktop and mobile projects):

- Viewport bounds for key headings and contact details.
- Work project switching by pointer and keyboard.
- Avatar background and reduced-motion behavior.
- Pause and resume background motion control.
- Desktop Three.js 3D sculpture WebGL rendering and Lenis smooth-scroll gating.
- Command palette search, keyboard shortcut (`Ctrl/Cmd+K`), and `Escape` focus restoration.
- Mobile navigation menu, `Escape` focus restoration, and closing on resize to desktop.
- Theme toggle switching and persistence across reloads.
- AI Assistant opening, consecutive prompts, closing, and word-boundary intent matching.
- One-click email copy confirmation feedback.
- Desktop `ScrollRail` navigation and zero uncaught page errors.
- Canonical/Open Graph deployment metadata, direct email link, and résumé/source links.

## Browser test design

Playwright runs one worker so desktop and mobile interactions are checked deterministically in local and CI environments.

## Manual regression checks

- Review desktop and small-mobile layouts in both dark and light modes.
- Test Tab, Enter, Space, Escape, and arrow-key behavior.
- Enable reduced motion and confirm content remains usable.
- Check browser console for failed assets or WebGL errors.
- Verify the deployed site includes the intended canonical URL, social image, and sitemap.
