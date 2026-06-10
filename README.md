# Neoversity — React Homework #3

Educational React application for contact management (phonebook) demonstrating
component architecture, state management, form validation, and persistent data
storage using `localStorage`.

## 📋 Overview

**Phonebook** allows users to:

- Add new contacts (name and phone number)
- Edit existing contacts
- Delete contacts from the list
- Search contacts by name in real-time
- Automatically save data to `localStorage` (data persists across page reloads)
- Work with pre-populated list of test contacts

## 🛠 Technology Stack

- **React 19** — modern UI library
- **Vite** — fast build tool and dev server
- **CSS Modules** — modular component styling
- **Formik** — form state management
- **Yup** — data schema validation
- **nanoid** — unique ID generation
- **react-icons** — icon library
- **clsx** — conditional CSS class composition
- **modern-normalize** — CSS normalization

## 📁 Project Structure

```text
src/
├── components/
│   ├── PhoneBook/           # Main application logic
│   ├── ContactForm/         # Form for adding/editing contacts
│   ├── ContactList/         # Contact list display
│   ├── Contact/             # Individual contact with action buttons
│   ├── SearchBox/           # Contact search input
│   ├── Section/             # Section container wrapper
│   ├── Container/           # Centered container component
│   ├── Heading/             # Heading component
│   └── Text/                # Text component
├── hooks/
│   └── useLocalStorage.js   # localStorage management hook
├── styles/
│   ├── reset.css            # CSS reset
│   └── variables.css        # CSS variables
└── App.jsx                  # Root component
```

## 📋 Requirements

- Node.js (recommended LTS version)
- pnpm (or npm/yarn)

## 🚀 Installation & Running

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Start development server (with hot-reload):

   ```bash
   pnpm run dev
   ```

3. Build for production:

   ```bash
   pnpm run build
   ```

4. Preview production build locally:

   ```bash
   pnpm run preview
   ```

## 🎨 Additional Scripts

- `pnpm run lint` — check code with ESLint
- `pnpm run format` — auto-format code with Prettier

## 💾 Features

- **localStorage** — all contacts are automatically saved in browser storage
- **Form validation** — name (3-50 characters) and phone number in `000-00-00`
  format
- **CSS Modules** — isolated styles for each component
- **Real-time search** — instant contact filtering as you type
- **Contact editing** — two-way synchronization between form and contact data
