# Escape the Release

A browser-based, single-player educational escape room game that teaches ISO/IEC/IEEE 29119 — the Software Testing standard.

## About

The player is a software engineer locked inside a release environment. To escape, they must solve five rooms, each testing a different part of ISO/IEC/IEEE 29119:

| Room | Topic | 29119 Part |
|------|-------|------------|
| Planning Room | Test documentation & processes | Part 3 |
| Technique Room | Boundary Value Analysis | Part 4 |
| State Transition Room | State transition testing | Part 4 |
| Traceability Room | Requirement traceability | Part 3 |
| Release Gate | Synthesis + Keyword Driven Testing | Parts 1–5 |

Each room contains 5 multiple-choice questions ordered from easy to hard. At the end, the player receives a Score Report with a grade and a release verdict (APPROVED at 75%+, otherwise NOT APPROVED).

## Tech Stack

- React (Vite)
- lucide-react (icons)
- Plain inline styles (no CSS framework dependency in the game component)

## Setup

```bash
git clone <this-repo-url>
cd escape-the-release
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Team

- Kutay İnal — Designer / Developer

## Course

CMPE480 — International Software Engineering Standards, Spring 2026