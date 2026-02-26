# Mobile.de Interview Practice

A React + TypeScript project for practicing coding interviews focused on car marketplace features.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Project Structure

```
src/
  ├── types.ts           # TypeScript interfaces
  ├── mockApi.ts         # Mock API functions (simulates backend)
  ├── components/
  │   └── CarList.tsx    # Main practice component
  ├── App.tsx            # Main app entry
  ├── App.css            # Basic styles
  └── main.tsx           # React entry point
```

## Features

- **TypeScript**: Full type safety
- **Mock API**: Simulated backend with async functions
- **Car List Component**: Practice component with CRUD operations
- **Clean Structure**: Simple, interview-ready setup

## Practice Tasks

The `CarList.tsx` component demonstrates:
- Fetching data from API
- Loading and error states
- Search functionality
- Delete operations
- TypeScript interfaces

## Dependencies

- React 18
- TypeScript
- Vite (build tool)

No external UI libraries - pure React for interview practice.
