# ⚡ SAKSHI DALVI — INTERACTIVE NEO-BRUTALIST PORTFOLIO & DEV JOURNAL

Welcome to the codebase of my professional portfolio and dev journal! This is a highly custom, tactile, retro-styled web experience crafted with clean **Neo-Brutalism** and **Notebook** aesthetic modes. 

Designed to look like a physical developer blueprint lab and a ruled paper note-taking binder, it offers delightful micro-interactions, canvas-driven physical structures, and smooth, responsive states.

---

## 🎨 Creative Features & Aesthetic Philosophy

### 1. Dual Mode System (Chaos ⇄ Notebook)
* **Chaos Mode (Default)**: A high-contrast, bold, neo-brutalist playground featuring sharp borders, offset box-shadows (`var(--shadow-brutal)`), vibrant color fills, wobbly physics cards, and retro directory file structures.
* **Notebook Mode**: Simulates a physical spiral-bound notebook. Features light notebook-ruled lines, wobbly handwriting typography, red vertical margins, translucent binder tape accents (`.tape-piece`), paperclip brackets, and organic checkmark bullet lists.

### 2. Bilateral 6-Portal Scattered Gateways
Instead of traditional rigid grids, the Hero section scatters exactly **six entry portals** that float symmetrically with bilateral balance:
1. **`human_behind_the_screen & credentials.zip`**: The gate to academic bio records and certificates.
2. **`things_i_can_do.js`**: Re-routed entryway showcasing Technical Abilities and responsive Stack Stickers.
3. **`PROJECTS`**: Entry to interactive project sandboxes and canvas labs.
4. **`HERE'S WHAT I'VE BEEN UPTO`**: Logs of milestones, memories, and learning progress.
5. **`EXPERIENCE`**: Ruled career achievements, software internships, and timeline lists.
6. **`more_of_me.exe`**: Executable console mockup housing direct ticket buttons to **Git GitHub, Linkedln, and X (Twitter)**.

### 3. Pencil-Red Hand-Drawn Doodle Arrows
* Embedded inline-SVG hand-drawn wavy doodle arrows pointing outwards from the central card.
* When hovering over any portal card, the corresponding arrow wiggles organically, scales up (`scale(1.1)`), and highlights in pencil red (`stroke: var(--accent-red)`) to pull a user's attention.

### 4. Tactile Drag-and-Drop Canvas Physics
* Fully custom-engineered vanilla JS mouse and pointer gesture system allowing visitors to grab, drag, spin, throw, and rearrange scattered cards across their workspace.
* Built-in boundary checks absolutely prevent cards from flying off-screen.

---

## 💻 Tech Stack & Architecture

* **Core**: Semantic HTML5, Vanilla ES6+ Javascript, CSS3 custom variables
* **Bundler & Tooling**: Vite 8+
* **Animations**: Native CSS Cubic-Bezier transition paths and organic micro-animations
* **Typography**: Space Grotesk, Inter, Caveat, Architects Daughter, Cormorant Garamond, DM Mono (Google Fonts)

---

## 📂 Project Directory Structure

```
neo-brutalist-portfolio/
├── public/
│   ├── favicon.svg             # Page icon
│   ├── icons.svg               # Inline SVG icon sprites
│   └── physics_lab_screenshot.png # High-quality visual screenshot placeholder
├── src/
│   ├── assets/
│   │   ├── hero.png            # Portrait/doodle asset
│   │   ├── javascript.svg      # JS sticker
│   │   └── vite.svg            # Vite sticker
│   ├── counter.js              # State counter utility
│   ├── main.js                 # Central Router, Drag Physics, & Popup controller
│   └── style.css               # CSS Variables, Animations, Grid columns & Layouts
├── .gitignore                  # Git exclusions (dist, node_modules, logs)
├── index.html                  # Central DOM layout container
├── package.json                # Project dependencies and script endpoints
├── package-lock.json           # Node lockfile
└── README.md                   # Creative project documentation (this file!)
```

---

## 🚀 Local Installation & Quick Start

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/sakshidalvi/neo-brutalist-portfolio.git
   cd neo-brutalist-portfolio
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Spin up Dev Server**:
   ```bash
   npm run dev
   ```
   *The server will boot instantly and listen on `http://localhost:5173/`.*

4. **Production Build Compilation**:
   ```bash
   npm run build
   ```
   *Generates optimized production assets in `dist/` directory.*
