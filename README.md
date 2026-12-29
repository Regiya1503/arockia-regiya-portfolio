# Arockia Regiya — Cinematic Portfolio (visual corrections)

## Run locally
1. Extract this ZIP.
2. Open the inner `arockia_regiya_portfolio_v4` folder in VS Code (the folder containing `package.json`).
3. Open the VS Code terminal in that folder.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the localhost URL printed by Vite.

If PowerShell blocks `npm`, use `npm.cmd install` and `npm.cmd run dev`.

## Changes in this version
- Adds layered, rotating square frames to the first-page background while keeping the existing hero content and portrait.
- Reworks the Work showcase into a layered, animated 3D portfolio wall and places the existing portrait in the centre.
- Updates the blue arch sequence to run in two stages: full-screen blue to the small arch/message, then full-screen blue again and back to the small arch as the portrait is revealed.
- Keeps the Projects section and the draggable Skills stack intact.
- Keeps the existing certifications, including the three Infosys Springboard / Tata Group & Forage certificates.

The motion visuals are created with CSS, Three.js and GSAP. The uploaded ZIP did not contain the original reference video as a video file, so the moving screens and square background are animated recreations rather than footage copied from that video.


## Latest visual corrections
- The blue transition is now a single pinned sequence: full blue field, readable curved panel, then the panel expands behind the rising portrait and hands into the About section.
- The Work showcase is now a continuously moving four-project square filmstrip (pauses on hover).
- The project frames currently use the existing supplied portrait with distinct project-themed crops and treatments. Replace the image in each `.film-photo` with a separate approved portrait/photo when you have four different photos available.

## Run locally
Open a terminal in this folder (the folder containing `package.json`), then run `npm install` and `npm run dev`.

## Latest visual corrections (December 2026)
- The Home/hero section and the existing site sections are retained.
- The blue transition is one pinned, scroll-controlled sequence: blue enters from below, fills the viewport, contracts into the curved arch with the text, and fades to reveal About.
- The About portrait is kept bright and unobscured, with its blue arch behind it.
- Selected Work now contains four distinct animated anime-inspired SVG scenes in a rotating 3D carousel: ISL Sign Language Recognition, Glucose Level Prediction research, HydroServe, and Personal Finance Tracker.
- The third project is named HydroServe throughout.

Run locally with `npm install` followed by `npm run dev`.


## Reference-matched visual update
This revision replaces the previous four-sided rotating ring with a front-facing project carousel:
- one large central project card and two angled neighbouring cards
- four selectable project dots and automatic rotation
- separate project artwork for ISL, glucose research, HydroServe and Personal Finance Tracker
- a full-bleed blue panel that shrinks into a rounded arch during scroll
- the About portrait is cropped to the subject and fills the blue arch

Run from this folder:
```bash
npm install
npm run dev
```
