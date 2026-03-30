# DentAI Scale

AI-powered scaling systems for modern dental practices. Precision growth through intelligent automation.

## Features

- **Autonomous Patient Acquisition** — AI agents identify and qualify high-value patients 24/7
- **Revenue Optimization Engine** — Intelligent analytics that spot missed opportunities in your patient base
- **HIPAA-Compliant Automation** — Enterprise-grade security built into every system
- **Lead Loss Calculator** — Interactive questionnaire that calculates monthly revenue loss from inefficient systems
- **Conversational AI Widget** — Integrated ElevenLabs voice AI for real-time patient assistance

## Tech Stack

- **React 19** with TypeScript
- **Vite** for fast development and builds
- **Tailwind CSS v4** for styling
- **Motion (Framer Motion)** for animations
- **Lucide React** for icons
- **Google Gemini AI** integration

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- A [Gemini API key](https://ai.google.dev/)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Subramani-blip/Dental-.git
   cd Dental-
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file and add your Gemini API key:
   ```bash
   cp .env.example .env.local
   ```
   Then edit `.env.local` and set your `GEMINI_API_KEY`.

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start development server on :3000  |
| `npm run build`   | Build for production               |
| `npm run preview` | Preview production build           |
| `npm run lint`    | Type-check with TypeScript         |
| `npm run clean`   | Remove build artifacts             |

## Project Structure

```
dentai-scale/
├── index.html              # HTML entry point
├── src/
│   ├── main.tsx            # React entry point
│   ├── App.tsx             # Main application component
│   ├── index.css           # Global styles & Tailwind config
│   └── components/
│       └── Effects.tsx     # Visual effects (grid, particles, light beam)
├── package.json
├── tsconfig.json
├── vite.config.ts
└── .env.example
```

## License

© 2026 DentAI Scale Systems. All rights reserved.
