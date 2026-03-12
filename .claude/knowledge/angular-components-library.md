# Angular Components Library: algemi-material-angular

## Location
```
/Users/arno/Documents/repos/Algemi/node/libs/frontend/shared/algemi-material-angular
```

## Import Path
```typescript
import { ... } from '@algemi/algemi-material-angular';
```

## Components

### 1. ChipComponent
- **Path:** `src/lib/components/chip/`
- **Purpose:** Customizable chip/tag component
- **Color variants:** 'green', 'grey', 'blue', 'orange', 'red'
- **Uses:** Angular signals (`input()` for color and text)
- **Styling:** CSS-driven with theme support

### 2. SwitchComponent
- **Path:** `src/lib/components/switch/`
- **Purpose:** Accessible toggle switch component
- **Features:**
  - Implements `ControlValueAccessor` for reactive forms
  - Keyboard accessible (Space and Enter keys)
  - Aria attributes support
- **Integration:** Works with Angular Forms API

### 3. UserAvatarComponent
- **Path:** `src/lib/components/user-avatar/`
- **Purpose:** Displays user profile information
- **Features:**
  - Photo URL support
  - Initials fallback
  - Standalone component using Angular signals

### 4. ConfirmationDialogComponent
- **Path:** `src/lib/components/confirmation-dialog/`
- **Purpose:** Material Dialog-based confirmation
- **Interface:** `ConfirmationDialogData`
- **Returns:** Boolean result on confirmation/decline
- **Features:** Configurable title, description, and button text

### 5. MessageSnackbarComponent
- **Path:** `src/lib/components/message-snackbar/`
- **Purpose:** Material Snack Bar notifications
- **Interface:** `MessageSnackbarData`
- **Default duration:** 2 seconds
- **Features:** Success and error icon support

## Architecture Patterns

### 1. Standalone Components
- All components use Angular standalone component pattern
- Minimal module dependencies (Angular 17+ style)

### 2. Control Value Accessor Pattern
- `SwitchComponent` implements `ControlValueAccessor`
- Enables reactive and template-driven forms integration

### 3. Angular Signals
- `input()` and `input.required()` for reactive inputs
- `model()` for two-way binding
- `output()` for event emission

### 4. Material Design Integration
- Uses Angular Material components (MatButton, MatDialog, MatSnackBar, MatIcon)
- Theme-aware styling with separate `.theme.scss` files

### 5. Accessibility
- Aria attributes support (`ariaLabel`, `ariaLabelledBy`)
- Keyboard navigation support
- Semantic HTML structure

## Project Structure

```
src/
├── lib/
│   ├── components/           # Reusable UI components
│   │   ├── chip/
│   │   ├── confirmation-dialog/
│   │   ├── message-snackbar/
│   │   ├── switch/
│   │   └── user-avatar/
│   ├── demo-components/      # Showcase/demo components
│   │   ├── button-demo/
│   │   ├── chip-demo/
│   │   ├── error-demo/
│   │   ├── input-demo/
│   │   ├── spinner-demo/
│   │   ├── switch-demo/
│   │   ├── table-demo/
│   │   └── user-avatar-demo/
│   └── pages/
│       └── design-system/    # Component showcase/documentation
└── index.ts                  # Main export file
```

## Build & Configuration

- **Build Tool:** Nx (monorepo)
- **Framework:** Angular (latest with standalone components)
- **Testing:** Jest with Angular preset
- **Styling:** SCSS with theme support
- **TypeScript:** Strict mode enabled

## Design System
The library includes a **Design System page** that serves as a showcase and documentation hub for all components. It demonstrates usage patterns and provides visual reference for the entire component library.

## Current Usage
Actively used in:
- `/Users/arno/Documents/repos/Algemi/node/apps/babboe/unknown-flow-frontend/`
- Other Algemi applications

## Type Exports
- `ChipColor` - Type for chip color variants
- `MessageSnackbarData` - Interface for snackbar configuration
- `ConfirmationDialogData` - Interface for dialog configuration
