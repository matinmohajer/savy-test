# List Manager

A **production-grade** list management interface built with Next.js 15, TypeScript, and Tailwind CSS.



## ✨ Features

### Core Functionality
- ✅ **Full CRUD Operations**: Create, read, update, and delete items
- ✅ **Form Validation**: Client-side validation with Zod schemas and react-hook-form
- ✅ **Duplicate Detection**: Prevents duplicate titles (case-insensitive)
- ✅ **Persistent Storage**: Auto-saves to localStorage with SSR-safe guards
- ✅ **Sorted Display**: Items sorted by creation date (newest first)

### User Experience
- ✅ **Accessible UI**: WCAG-compliant modals with focus management and keyboard navigation
- ✅ **Modern Design**: Clean interface with Tailwind CSS and dark mode support
- ✅ **Success Notifications**: Non-intrusive feedback for user actions
- ✅ **Loading States**: Proper loading indicators
- ✅ **Responsive Layout**: Mobile-first responsive design

### Developer Experience
- ✅ **Type-Safe**: Full TypeScript coverage with strict typing
- ✅ **Reusable Components**: Global UI component library
- ✅ **Centralized Constants**: All text, config, and magic numbers in constants
- ✅ **Utility Functions**: Shared helpers for common operations
- ✅ **Service Layer**: Business logic separated from UI components
- ✅ **Configuration Management**: Feature flags and app config centralized


## 📂 Project Structure

```
savy-test/
├── app/
│   ├── layout.tsx              # Root layout with metadata
│   ├── page.tsx                # Main List Manager page (client component)
│   └── globals.css             # Design system & Tailwind config
│
├── components/
│   ├── ui/                     # 🎨 Reusable UI Component Library
│   │   ├── Button.tsx          # Button with variants (primary, secondary, danger, ghost)
│   │   ├── Input.tsx           # Text input with validation states
│   │   ├── Textarea.tsx        # Textarea with validation states
│   │   ├── FormField.tsx       # Shared form field wrapper (DRY)
│   │   ├── Modal.tsx           # Accessible modal component
│   │   ├── Alert.tsx           # Alert/notification component
│   │   └── index.ts            # Barrel export
│   │
│   ├── Header.tsx              # App header with Create button
│   ├── EmptyState.tsx          # Empty state UI
│   ├── ItemCard.tsx            # Individual item display
│   └── ItemFormModal.tsx       # Create/Edit modal form
│
├── lib/
│   ├── config/                 # ⚙️ Configuration & Feature Flags
│   │   ├── app.ts              # App-wide configuration (timeouts, limits, etc.)
│   │   └── index.ts            # Barrel export
│   │
│   ├── constants/              # 📝 Centralized Text & Messages
│   │   ├── content.ts          # UI text, labels, descriptions
│   │   ├── messages.ts         # Success, error, confirmation messages
│   │   ├── ui.ts               # Button labels, common UI text
│   │   ├── validation.ts       # Validation error messages
│   │   └── index.ts            # Barrel export
│   │
│   ├── hooks/                  # 🪝 Custom React Hooks
│   │   └── useItemsStore.ts    # Items state management with useReducer
│   │
│   ├── services/               # 💼 Business Logic Layer
│   │   └── itemService.ts      # Item operations (create, update, sort, validate)
│   │
│   ├── utils/                  # 🛠️ Utility Functions
│   │   ├── string.ts           # String manipulation (interpolate, slugify, etc.)
│   │   ├── date.ts             # Date formatting helpers
│   │   ├── classNames.ts       # Class name composition (cn utility)
│   │   └── index.ts            # Barrel export
│   │
│   ├── types.ts                # TypeScript type definitions
│   ├── validators.ts           # Zod validation schemas
│   ├── localStorage.ts         # Safe localStorage operations
│   └── useItemsStore.ts        # Re-export for backwards compatibility
│
└── Documentation/
    ├── README.md               # This file
    ├── DESIGN_SYSTEM.md        # Design system documentation
    ├── CONSTANTS.md            # Constants usage guide
    └── REFACTORING_SUMMARY.md  # Refactoring history
```

### Architecture Layers

```
┌─────────────────────────────────────────────┐
│          Presentation Layer (UI)             │
│   components/ - React components            │
│   app/ - Next.js pages & layouts            │
└─────────────────┬───────────────────────────┘
                  │
┌─────────────────▼───────────────────────────┐
│         Business Logic Layer                 │
│   services/ - Domain logic                  │
│   hooks/ - State management                 │
└─────────────────┬───────────────────────────┘
                  │
┌─────────────────▼───────────────────────────┐
│          Data/Utility Layer                  │
│   utils/ - Helper functions                 │
│   config/ - Configuration                   │
│   constants/ - Static data                  │
│   localStorage - Persistence                │
└─────────────────────────────────────────────┘
```

---

## 🎨 Design System

All colors are centralized in `app/globals.css` using Tailwind CSS 4's `@theme` directive:

- **Semantic color tokens**: `primary-600`, `surface`, `text-primary`, `border`, etc.
- **Automatic dark mode**: Colors adapt via `prefers-color-scheme`
- **Easy theming**: Change one value, update entire app
- **Type-safe**: Tailwind validates all color tokens at build time
---

## 📦 Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript 5 (strict mode) |
| **Styling** | Tailwind CSS 4 |
| **Form Management** | react-hook-form + Zod |
| **UI Primitives** | Headless UI |
| **Date Utilities** | date-fns |
| **State Management** | React useReducer |
| **Validation** | Zod schemas |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or compatible runtime
- npm, pnpm, or yarn

### Installation

```bash
# Install dependencies
npm install
# or
pnpm install
```

### Development

```bash
# Start development server (with Turbopack)
npm run dev

# Open http://localhost:3000
```

### Build

```bash
# Create production build
npm run build

# Start production server
npm start
```

### Linting

```bash
npm run lint
```

---