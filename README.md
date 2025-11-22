# React TypeScript Checkpoint

This project demonstrates converting React components from JavaScript to TypeScript with proper type annotations.

## Components

### 1. Greeting (Functional Component)
- Located in `src/components/Greeting.tsx`
- Demonstrates TypeScript props typing with `React.FC<GreetingProps>`
- Uses interface for type-safe props

### 2. Counter (Class Component)
- Located in `src/components/Counter.tsx`
- Demonstrates TypeScript state and props typing with `Component<CounterProps, CounterState>`
- Shows proper typing for class component state and methods

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
.
├── src/
│   ├── components/
│   │   ├── Greeting.tsx    # Functional component with TypeScript
│   │   └── Counter.tsx      # Class component with TypeScript
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   ├── App.css              # App styles
│   └── index.css            # Global styles
├── index.html               # HTML entry point
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite configuration
└── README.md                # This file
```

## TypeScript Features Demonstrated

- ✅ Interface definitions for props and state
- ✅ `React.FC<Props>` for functional components
- ✅ `Component<Props, State>` for class components
- ✅ Type annotations for methods
- ✅ Strict type checking enabled

## Technologies Used

- React 18
- TypeScript 5
- Vite (build tool)
- ESLint (linting)

