# FundQuest 

**An interactive mutual fund simulation for young learners (ages 10–16)**

FundQuest is a React + Vite educational web app that teaches children how mutual funds work through storytelling, choices, rewards, mistakes, and consequences. Instead of reading definitions, players experience pooling money, choosing a fund manager, facing market events, and seeing how diversification affects outcomes.

---

## Project Overview

Many kids hear words like *mutual fund*, *portfolio*, and *diversification* without understanding what they mean. FundQuest turns these ideas into a short, guided adventure:

1. **Discover** why pooling money can be smarter than investing alone  
2. **Learn** what a mutual fund is through animation and narrative  
3. **Choose** a fund manager with different risk styles  
4. **Experience** market ups and downs  
5. **Review** performance and celebrate learning  

The simulation starts with **₹5,000** pooled from five friends (₹1,000 each) and changes based on the manager and market events the player encounters.

---

## Features

| Feature | Description |
|--------|-------------|
| **Interactive intro** | Choose to invest alone or pool money together, with feedback that teaches teamwork |
| **Pooling animation** | Coins move into a shared fund jar; total counts up to ₹5,000 |
| **Fund manager selection** | Pick Safe Sara, Balanced Ben, or Risky Ravi — each with unique risk/reward traits |
| **Market simulation** | Three events (Gaming Boom, Fuel Prices Rise, Market Recovery) with manager-specific gains/losses |
| **Portfolio report** | Compare start vs. end value, see diversification, and read manager reflections |
| **Results & badge** | Celebration screen, learning recap, and **Mutual Fund Master** achievement |
| **Progress tracking** | Step indicator across the full journey |
| **Polished UI** | Playful, mobile-friendly design with smooth Framer Motion animations |

---

## Learning Objectives

By the end of FundQuest, learners should understand:

-  **Pooling money** — Why people combine money to invest together  
-  **Mutual funds** — A shared fund that many people contribute to  
-  **Fund managers** — Someone who helps decide where the pooled money is invested  
-  **Diversification** — Spreading money across different investments to reduce risk  
-  **Market impact** — How real-world events can raise or lower fund value  
-  **Risk vs. reward** — Safer choices vs. riskier choices lead to different outcomes  

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [React](https://react.dev/) | UI components and screen flow |
| [Vite](https://vitejs.dev/) | Fast dev server and production build |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling and responsive layout |
| [Framer Motion](https://www.framer.com/motion/) | Animations and transitions |

---

## Folder Structure

```
fundquest/
├── public/
├── assets/
│   └── screenshots/          # App screenshots for README & portfolio
│       ├── home.png          # Intro / onboarding
│       ├── manager.png       # Fund manager selection
│       └── result.png        # Final results screen
├── src/
│   ├── components/
│   │   ├── IntroScreen.jsx       # Alone vs. pool choice
│   │   ├── PoolingScreen.jsx     # Mutual fund pooling lesson
│   │   ├── FundManagerScreen.jsx # Manager selection
│   │   ├── EventScreen.jsx       # Market event simulation
│   │   ├── PortfolioScreen.jsx   # Fund performance summary
│   │   ├── ResultScreen.jsx      # Final recap & badge
│   │   └── ProgressBar.jsx       # Journey progress indicator
│   ├── data/
│   │   └── events.js             # (Legacy) event data reference
│   ├── App.jsx                   # Main screen router & state
│   ├── main.jsx                  # App entry point
│   └── index.css                 # Global styles & Tailwind import
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Simulation Flow

```
Intro → Pooling → Fund Manager → Market Events → Portfolio → Results
  1        2            3              4              5          6
```

| Step | Screen | What happens |
|------|--------|----------------|
| 1 | **Intro** | Kids learn why pooling money can beat investing alone |
| 2 | **Pooling** | ₹1,000 × 5 friends → one ₹5,000 mutual fund |
| 3 | **Fund Manager** | Choose Safe Sara, Balanced Ben, or Risky Ravi |
| 4 | **Events** | Three market scenarios change fund value |
| 5 | **Portfolio** | Review profit/loss, diversification, and manager notes |
| 6 | **Results** | Badge, recap, and share per friend (`money ÷ 5`) |

### Manager impact on market events

| Manager | Event 1 | Event 2 | Event 3 |
|---------|---------|---------|---------|
| Safe Sara  | +₹150 | −₹50 | +₹100 |
| Balanced Ben  | +₹300 | −₹100 | +₹250 |
| Risky Ravi  | +₹500 | −₹300 | +₹450 |

---

##  Screenshots

> Add your screenshots to `assets/screenshots/` and they will appear below.

### Intro & onboarding
![Intro screen](./assets/screenshots/home.png)

### Fund manager selection
![Fund manager screen](./assets/screenshots/manager.png)

### Final results
![Results screen](./assets/screenshots/result.png)

---

##  Installation & Setup

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- npm (comes with Node.js)

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd fundquest
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### 4. Build for production

```bash
npm run build
```

Output is generated in the `dist/` folder.

### 5. Preview production build locally

```bash
npm run preview
```

### Other scripts

```bash
npm run lint    # Run ESLint
```

---

## Deployment

FundQuest is a static React app and can be deployed for free on platforms such as:

| Platform | Notes |
|----------|--------|
| [Vercel](https://vercel.com/) | Connect GitHub repo, build command: `npm run build`, output: `dist` |
| [Netlify](https://www.netlify.com/) | Drag-and-drop `dist` or connect repo with same build settings |
| [GitHub Pages](https://pages.github.com/) | Use `base` in `vite.config.js` if deploying to a subpath |

**Typical deploy steps (Vercel / Netlify):**

1. Push project to GitHub  
2. Import repository on your hosting platform  
3. Set **Build command:** `npm run build`  
4. Set **Output directory:** `dist`  
5. Deploy  

---

## Future Improvements

- [ ] Sound effects and background music for key moments  
- [ ] Save progress with `localStorage`  
- [ ] More market events and randomization  
- [ ] Accessibility improvements (ARIA labels, keyboard navigation)  
- [ ] Unit tests for simulation logic  
- [ ] Teacher/parent dashboard with learning summaries  
- [ ] Hindi / regional language support  
- [ ] Replace emoji placeholders with custom illustrations  

---

## Acknowledgments & AI Assistance

This project was built as an **internship portfolio piece** to demonstrate frontend skills, UX thinking, and financial literacy education design.

**AI tools** (including [Cursor](https://cursor.com/) and ChatGPT) assisted with implementation details such as component scaffolding, styling, and animation patterns.

The **product flow, simulation logic, learning sequence, and educational goals** were designed intentionally to teach mutual fund concepts in a kid-friendly way — not generated blindly without structure.

---

## License

This project is for educational and portfolio purposes. Update this section if you add an open-source license.

---

**FundQuest** — Learn money together. Grow smarter. 
