**FAQ Component (Beginner Friendly)**

This small project demonstrates a beginner-friendly FAQ component built with React, Vite, and Tailwind CSS. It contains a simple FAQ UI 

**Project:** A minimal FAQ UI using modern frontend tools and utility-first CSS.

**Tech Stack:**
- **React**: UI library used with JSX components.
- **Vite**: Dev server and build tool for fast development.
- **Tailwind CSS**: Utility-first CSS for styling .

**Files to look at:**
- [src/components/FaqCard.jsx](src/components/FaqCard.jsx)
- [src/components/ToggleBar.jsx](src/components/ToggleBar.jsx)
- [src/App.jsx](src/App.jsx)

Getting started (basic commands):

```bash
pnpm install
pnpm dev
```

Build for production:

```bash
pnpm build
pnpm preview
```

How to use the components (example):

1. Import the component where you want to show FAQs:

```jsx
import FaqCard from './src/components/FaqCard.jsx'

function Example(){
  return (
    <div>
      <FaqCard question="What is this project?" answer="A simple FAQ component for learning." />
    </div>
  )
}
```

2. `FaqCard` props (common):
- `question` (string) — the FAQ title.
- `answer` (string or JSX) — the content shown when expanded.
- `initialOpen` (boolean, optional) — whether the card starts open.




