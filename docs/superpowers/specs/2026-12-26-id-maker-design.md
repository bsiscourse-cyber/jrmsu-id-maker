# Student ID Maker — Design Specification

Date: 2026-12-26
Workspace: `c:\Users\YouBeenH4ck\Documents\id maker`

## 1. Intent & Why

Build a clean, minimal web application for creating and previewing Student ID cards in interactive 3D using the React Bits `<Lanyard />` component (`three` + React, JS + CSS).

The first template is a polished, high-resolution rendition of the **Jose Rizal Memorial State University (JRMSU) – Tampilisan Campus** Student ID (front and back), styled faithfully after the school's layout while upgrading typography, alignment, color balance, and watermark clarity. The app architecture isolates ID card templates from the editor and 3D stage so future ID redesigns can be added or swapped in cleanly without rewriting the UI or lanyard viewer.

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- **Minimal Web UI**: Distraction-free split layout with a clean, understated side panel for inputs and a spacious studio stage for the 3D `<Lanyard />`.
- **Front / Back Switch**: A clear Front / Back toggle that smoothly flips the 3D lanyard card to the chosen side and stays synchronized when the user clicks the 3D card directly.
- **Polished JRMSU Classic Template (Canvas 2D, `1024 × 1440` portrait matching `<Lanyard />` `1.6 : 2.25` aspect)**:
  - **Lanyard Slot Clearance**: The 3D card geometry punches a lanyard slot centered near the top (`y = 5.8%` from top, height `3.1%`, width `21.25%` of card width, roughly `y = 60..106px` on a `1024 × 1440` canvas). Both front and back layouts position their top visual elements cleanly below/around this slot so nothing important is clipped.
  - **Front (`1024 × 1440`)**:
    - **Top royal-blue header band (`y: 0..248`)**: Rich royal-blue gradient (`#0c6fd8` to `#0754b0`) with a centered circular university seal (`cy = 176`, `r = 68`) sitting cleanly below the lanyard punch slot and kissing the top gold divider. Defaults to a crisp procedural JRMSU-inspired circular emblem (gold outer ring with university text, inner shield/crest silhouette) and supports custom seal image upload.
    - **Crisp white divider stripe (`y: 248..260`)**.
    - **University gold banner (`y: 260..484`)**: Warm gold gradient (`#f8d542` to `#eec11d`), followed by a crisp white divider stripe (`y: 484..496`). Centered text lines:
      1. `Republic of the Philippines` (dark charcoal-olive serif `#26210f`)
      2. `JOSE RIZAL MEMORIAL STATE UNIVERSITY` (bold uppercase serif, larger)
      3. `Tampilisan Campus` (medium serif)
      4. `The Premier University in Zamboanga del Norte` (crimson `#c4302b`, blackletter/gothic font `UnifrakturMaguntia`)
    - **Royal-blue main body (`y: 496..1178`)**: Rich royal-blue gradient (`#0d74df` to `#0757b8`) overlaid with a subtle repeating circular seal watermark grid (`opacity ~0.07`).
      - Centered white-framed portrait photo box (`~416 × 436` photo inside a crisp `20px` white border/mat, cover-cropped, with a clean neutral portrait silhouette before upload).
      - Centered bold white values directly beneath the photo (values only, no field labels, matching the school ID):
        - Student ID Number (e.g., `TC-26-A-00124`)
        - Student Full Name (uppercase, largest, auto-shrinking gracefully for long names)
        - Course / Program (uppercase, e.g., `BSIS`)
    - **White double-stripe accent (`y: 1178..1206`)**: `10px` white bar, `8px` blue gap, `10px` white bar.
    - **Bottom university gold footer (`y: 1206..1440`)**: Warm gold gradient (`#f8d542` to `#eec11d`) containing the University President's signature overlapping cleanly near the top of the footer (optional transparent image upload + refined default calligraphic stroke), uppercase serif name (`MARIA RIO ABDON-NAGUIT, Ph. D.`), and serif title (`University President`).
  - **Back (`1024 × 1440`)**:
    - **Clean warm-white card surface (`#fbfbf9`)** with a subtle large circular seal watermark centered behind the signature area (`opacity ~0.055`).
    - **Top crimson rounded pill (`y: 128..198`, clearing the lanyard slot)**: `#cc333a`, centered white text `In case of emergency, please contact:`.
    - **Centered emergency contact block (`y: 222..356`)**: Values only (no field labels), dark charcoal (`#1e1e1c`), clean sans-serif: Contact Name (semibold), Address (regular, auto-wraps up to 2 lines), Phone Number (medium).
    - **Clean open breathing space (`y: 360..550`)**: Left intentionally empty where the school applies the physical `ENROLLED` sticker.
    - **Student's Signature block (`y: 590..720`)**: Thin centered horizontal rule (`66%` card width) with optional uploaded or hand-drawn student signature above the line, and centered serif caption `Student's Signature` underneath.
    - **Two school signatories stacked vertically (`y: 790..1150`)**:
      1. Optional signature overlay + bold serif `GEMARIE B. BAQUILLER, E.M.D` + italic serif `Asso. Dean, Student Affairs & Services`.
      2. Optional signature overlay + bold serif `DANA FAYE TALAMISAN SALUNDAGUIT, Ed. D` + italic serif `Campus Director`.
    - **Bottom crimson notice bar (`y: 1254..1386`)**: Rounded inset banner (`#cc333a`) spanning cleanly across the bottom width (omitting the QR code sticker) with bold white uppercase serif `NON-TRANSFERABLE` and smaller white uppercase serif `VALID ONLY FOR THE SEMESTER AS INITIALED`.
- **High-Resolution PNG Export**: One-click download of Front PNG and Back PNG (`1024 × 1440` portrait) directly from the rendered card canvases.
- **Modular Template System**: Each template is a self-contained module exporting `{ id, name, orientation, width, height, defaultData, renderFront(ctx, data, assets, size), renderBack(ctx, data, assets, size) }` registered in `src/templates/index.js`. The editor operates on this shared student ID data model so future ID visual redesigns plug in cleanly as new template modules without over-engineering a heavy dynamic form builder.

### Non-Goals
- **No `ENROLLED` semester sticker** on the back of the card (applied physically by the school).
- **No QR code** on the back of the card (applied physically by the school).
- No backend, user accounts, database, or server-side image processing.
- No heavy/cluttered design-tool chrome (layers panels, multi-page dashboards, floating toolbars).

### Anti-Goals
- Do not make the ID card itself "stripped-down minimal" at the expense of its recognizable JRMSU visual identity; minimalism applies to the **web application UI**, while the **ID card** should look authentic, rich, and polished.
- Do not suffer keystroke lag or font/CORS failures from DOM-to-image screenshotting.

## 3. Constraints

- **Stack**: Vite + React (JavaScript + CSS) + `three`.
- **Lanyard Component Source**: Use the verbatim React Bits `<Lanyard />` JavaScript + CSS source provided by the user in this conversation (pure `three`, built-in cloth/rigid-body physics, `frontImage`/`backImage`, `finish`, `metal`, `strapColor`, `strapImage`, `orientation: 'portrait'` with `1.6 : 2.25` aspect ratio), adding only lightweight controlled `side` (`'front' | 'back'`) and `onSideChange` props wired to its existing `sim.turn` + flip impulse logic.
- **Local-only processing**: All uploaded photos, seals, and signatures stay client-side in browser memory.
- **Lanyard Physics & Interaction**: Preserve full React Bits `<Lanyard />` physics (drag, stretch, throw, click-to-flip, finishes, metal hardware, intro swing).
- **Responsive**: Side-by-side layout on desktop/laptop screens (`>= 860px`), cleanly stacked on narrower viewports.

## 4. Approaches Considered

### Option 1: Vite + React with a Modular Canvas 2D Card Renderer *(Selected)*
Each ID template lives in its own module (`src/templates/<name>.js`) that renders high-res Front and Back faces (`1024 × 1440`) onto offscreen HTML5 canvases and outputs data URLs directly to `<Lanyard frontImage={...} backImage={...} />`.
- **Pros**: Instant updates while typing, crisp textures on the 3D card, reliable high-DPI PNG downloads with zero extra dependencies, and clean template isolation for future ID redesigns.
- **Trade-offs**: Template layouts are written with Canvas 2D drawing utilities rather than HTML/CSS.

### Option 2: Vite + React with HTML/CSS Card Templates + `html-to-image` *(Rejected)*
Render the card using React + CSS and capture snapshots to PNG via `html-to-image` on every change.
- **Pros**: Familiar CSS layout editing.
- **Trade-offs**: Noticeable lag during live typing, webfont/CORS rasterization edge cases, and extra library overhead.

## 5. User-Decided Details

- **Card reference & omissions**: Based on the JRMSU Tampilisan Campus ID (front & back), polished visually; omit `ENROLLED` sticker and `QR code`.
- **Web UI style**: Minimal web design with inputs placed neatly on the side panel.
- **Front / Back control**: Explicit Front / Back switch for the ID card.
- **Future extensibility**: Structure templates modularly so the ID design can be redesigned later.
- **Build approach**: Option 1 (Vite + React + Modular Canvas 2D Card Renderer).

## 6. Architecture & Builder Decisions

These implementation details are proposed by the builder and open to adjustment:

1. **Project Structure**:
   - `src/components/Lanyard/Lanyard.jsx` & `Lanyard.css` — React Bits `<Lanyard />` integrated verbatim, extended with optional controlled `side` (`'front' | 'back'`) and `onSideChange(nextSide)` props so toggling Front/Back in the UI spins the 3D card via the existing `sim.turn` + angular impulse mechanism, and clicking the card notifies the UI.
   - `src/templates/jrmsuClassic.js` — Default values, field schema, procedural JRMSU-inspired emblem renderer, subtle default signature strokes, and `renderFront` / `renderBack` Canvas 2D renderers (`1024 × 1440`).
   - `src/templates/index.js` — Template registry (`TEMPLATES`, `DEFAULT_TEMPLATE_ID`) for seamless future redesigns.
   - `src/hooks/useCardTextures.js` — Loads uploaded image objects, waits for document fonts (`Cinzel`/`Libre Baskerville`/`UnifrakturMaguntia`/`Plus Jakarta Sans`), renders front/back canvases on state changes (light `requestAnimationFrame`/debounce so typing stays 60fps), and exposes `{ frontUrl, backUrl, downloadFace }`.
   - `src/components/EditorPanel.jsx` — Minimal left sidebar (`340px`–`360px` wide):
     - Header: App title + subtle `Reset` button.
     - Segmented `Front` / `Back` switch (synced with the 3D lanyard side) so the user only sees the inputs relevant to the face they're editing.
     - **Front inputs**: Student Photo upload (with remove/replace), ID Number, Full Name, Course/Program.
     - **Back inputs**: Emergency Contact Name, Address, Phone Number, Student Signature (upload image or quick draw/clear).
     - **Collapsible "School & Officials" accordion** (closed by default to keep the UI minimal): School Seal upload, University Name, Campus, Motto, President Name/Title/Signature, Asso. Dean Name/Title/Signature, Campus Director Name/Title/Signature.
     - **Collapsible "Card & Lanyard" accordion** (closed by default): Finish (`glossy`, `matte`, `holographic`, `metallic`), Metal Clamp (`silver`, `gold`, `graphite`), Strap Color swatches + picker, Optional Strap Image upload.
     - Footer bar: `Download Front` and `Download Back` PNG buttons.
   - `src/components/StageControls.jsx` — Minimal floating pill at the bottom of the 3D stage with `Front` / `Back` toggle and a subtle interaction hint (`Drag to swing · Click card to flip`).
2. **Visual Aesthetic (Minimal Web Studio)**:
   - Light, refined studio backdrop (`#f4f4f1` with a subtle warm radial studio spotlight behind the 3D card so both the white back and blue/gold front read with clear contrast).
   - Crisp `1px` borders (`#e6e6e1`), clean white sidebar (`#ffffff`), neutral ink hierarchy (`#171717`, `#5c5c56`, `#8c8c85`), and a single restrained accent matching the card's royal blue (`#0b63c5`) only for active focus/selection states.
   - Default lanyard strap color `#0b3b75` (deep university navy) with `silver` metal clamp and `glossy` finish — editable in the collapsible Lanyard section.
3. **Typography**:
   - Web UI: Clean geometric sans (`Inter` / system UI fallback).
   - ID Card (loaded via Google Fonts with clean fallbacks): `Libre Baskerville` / `Georgia` for formal university serif headers & signatory titles, `UnifrakturMaguntia` (classic blackletter/gothic) for `The Premier University in Zamboanga del Norte`, and crisp bold geometric sans (`Plus Jakarta Sans`) for Student ID, Name, Course, and emergency contact details.
4. **Prefilled Sample Data**:
   - Pre-populated with clean realistic placeholder values (not private personal data — wait: we can use generic JRMSU Tampilisan placeholder student info like `TC-26-A-00124` / `JUAN DELA CRUZ` / `BSIS` and generic emergency contact placeholder, while keeping the official JRMSU school header and campus officials prefilled from the reference so it looks immediately authentic and ready to edit!).
