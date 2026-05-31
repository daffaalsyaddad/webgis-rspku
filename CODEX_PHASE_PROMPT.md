# Codex Phase Prompt — WebGIS Rumah Sakit Pekanbaru

## General Instruction

You are a senior frontend engineer, WebGIS developer, and UI designer.

Read `PROJECT_GUIDELINE.md` first. Follow all rules strictly.

This project is a qgis2web export using OpenLayers. Do not break the existing map. Do not rewrite the map from scratch. Enhance progressively.

Use:
- Tailwind CSS CDN
- GSAP CDN
- Three.js CDN
- Vanilla JavaScript
- OpenLayers existing map instance
- shadcn/ui inspired visual design

Do not use React unless explicitly requested later.

---

# PHASE 1 — Project Inspection and Safety Setup

Tasks:
1. Inspect `index.html`.
2. Identify map container.
3. Identify existing OpenLayers map variable.
4. Identify layer variables.
5. Identify hospital layer/source.
6. Identify popup structure.
7. Add safe custom files:
   - `styles/custom.css`
   - `custom.js`
8. Link custom files in `index.html`.
9. Add Tailwind CSS CDN.
10. Add GSAP CDN.
11. Add Three.js CDN.

Rules:
- Do not remove existing qgis2web scripts.
- Do not rename existing layer variables unless necessary.
- Do not break map initialization.

Expected output:
- Project still runs exactly like before.
- No UI redesign yet.
- Only safe setup.

---

# PHASE 2 — Modern Layout UI

Create a modern WebGIS layout.

Add:
1. Top navbar with title:
   `WebGIS Persebaran Rumah Sakit di Kota Pekanbaru`
2. Subtitle:
   `Peta interaktif persebaran fasilitas rumah sakit di Kota Pekanbaru berbasis WebGIS.`
3. Floating search panel.
4. Left sidebar dashboard.
5. Floating map action buttons.
6. Modern layer panel container.
7. Responsive layout.

Design:
- shadcn/ui inspired
- white/slate/teal palette
- rounded-xl / rounded-2xl
- subtle shadow
- backdrop blur
- clean typography
- no excessive emoji

Expected output:
- Website no longer looks like raw qgis2web.
- Map remains fullscreen behind UI.
- Existing controls still work.

---

# PHASE 3 — Search Hospital Feature

Build a custom hospital search feature.

Requirements:
1. Search by hospital name.
2. Show live suggestions while typing.
3. Clicking suggestion zooms to hospital point.
4. Highlight selected hospital.
5. Open popup for selected hospital if possible.
6. Show empty state when no result found.
7. Add keyboard support:
   - Enter selects first result
   - Escape closes suggestions

Data source:
Use existing hospital layer from qgis2web/OpenLayers.

Expected output:
- User can search hospital names like:
  - Awal Bros
  - RSUD
  - Hermina
  - Eka Hospital

---

# PHASE 4 — Modern Popup Redesign

Improve popup appearance.

Popup should show only:
- Nama Fasilitas Kesehatan
- Jenis
- Kelas
- Alamat
- Kecamatan / WADMKC

Hide:
- fid
- Latitude
- Longitude
- BKK
- Provinsi
- Kabupaten/Kota
- technical metadata

Popup design:
- modern card
- title bold
- clean spacing
- badges for class and type
- button: `Lihat Detail`
- button: `Arahkan`

Expected output:
- Popup feels like modern Google Maps info card.

---

# PHASE 5 — Filter System

Add filters:

1. Filter by class:
   - Semua
   - A
   - B
   - C
   - D

2. Filter by type:
   - Semua
   - Rumah Sakit Umum Pemerintah
   - Rumah Sakit Umum Swasta
   - Rumah Sakit Khusus
   - Rumah Sakit Ibu dan Anak

3. Filter by kecamatan:
   - Semua kecamatan
   - Kecamatan from WADMKC field

Requirements:
- Filters update hospital visibility.
- Statistic cards update dynamically.
- Clear filter button available.

Expected output:
- User can explore hospital distribution interactively.

---

# PHASE 6 — Statistics Dashboard

Add statistic cards in sidebar:

1. Total rumah sakit
2. Total kecamatan
3. Rumah sakit kelas A/B/C/D
4. Rumah sakit pemerintah vs swasta
5. Active filter count

Design:
- compact
- elegant
- responsive
- animated with GSAP

Expected output:
- Dashboard looks useful and professional.

---

# PHASE 7 — Map Control Enhancement

Add custom buttons:

1. Reset view
2. Locate user
3. Toggle sidebar
4. Toggle dark mode
5. Toggle labels if possible
6. Fullscreen mode

Locate user:
- Use browser geolocation.
- Add marker for user location.
- Show toast if permission denied.

Expected output:
- WebGIS feels like a real interactive map app.

---

# PHASE 8 — Light Mode and Dark Mode

Implement theme switcher.

Requirements:
1. Light mode default.
2. Dark mode available.
3. Save preference to localStorage.
4. UI changes color properly.
5. Map container remains readable.
6. Sidebar, navbar, popup, search panel adapt to theme.

Design:
- Light: white/slate/teal
- Dark: slate-950/slate-900/cyan

Expected output:
- Premium dashboard look in both modes.

---

# PHASE 9 — GSAP Animation

Add subtle GSAP animations:

1. Loading screen intro.
2. Navbar slide down.
3. Sidebar fade/slide.
4. Statistic cards stagger animation.
5. Search suggestions animation.
6. Popup animation if possible.

Rules:
- Animations must be subtle.
- Do not overdo effects.
- Keep performance smooth.

Expected output:
- Website feels polished, not gimmicky.

---

# PHASE 10 — Three.js Background Accent

Add subtle Three.js visual effect.

Requirements:
1. Add lightweight animated background accent.
2. Do not cover the map.
3. Use it only for UI areas such as sidebar/header background.
4. Keep performance optimized.
5. Disable or reduce effect on mobile.

Possible effect:
- subtle particles
- soft gradient mesh
- slow moving dots

Expected output:
- Premium visual identity without disturbing the map.

---

# PHASE 11 — Mobile Responsive UI

Make mobile layout excellent.

Requirements:
1. Sidebar becomes bottom sheet.
2. Search bar stays accessible.
3. Buttons are touch friendly.
4. Layer control does not cover map.
5. Popup fits small screens.
6. No horizontal scroll.

Expected output:
- Website usable on Android phone.

---

# PHASE 12 — Final Cleanup and Deployment Preparation

Tasks:
1. Remove unused code if safe.
2. Keep all qgis2web dependencies intact.
3. Add README.md.
4. Add run instructions.
5. Add deployment guide for GitHub Pages / Netlify.
6. Test using Live Server.
7. Make sure file paths are relative.
8. Make sure no console errors.

Expected output:
- Project ready for presentation and deployment.