# 📦 SnippetVault

SnippetVault is a secure and fast platform to store, organize, and share code snippets.
Built for developers to manage reusable code efficiently.

## 🚀 Features

### 🔐 Authentication

`Secure login using Supabase Auth`

### 📁 Snippet Management

`Create, update, and delete code snippets`

### 🌐 Public Snippets

`Share snippets publicly with unique links`

### 👤 Public Profiles

`View a developer's shared snippets`

### 🏷 Tagging System

`Organize snippets with tags`

### 🔍 Search & Filter

`Quickly find snippets`

### 📱 Responsive UI

`Works on desktop and mobile`

### ⚡ Fast Data Fetching

`Powered by TanStack Query`

## 🖥 Tech Stack

- Nextjs
- React
- Typescript
- Supabase
- Tanstack Query
- Tailwind CSS
- PrismJS / Syntax Highlighting

## 📂 Project Structure

```bash
.
├── app
│   ├── (auth)
│   │   ├── login
│   │   └── register
│   ├── dashboard
│   │   └── page.tsx
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   ├── not-found.tsx
│   ├── page.tsx
│   ├── s
│   │   └── [id]
│   ├── snippets
│   │   ├── [id]
│   │   └── new
│   └── u
│       └── [username]
├── components
│   ├── layout
│   │   ├── MobileNav.tsx
│   │   └── Navbar.tsx
│   ├── ui
│   │   ├── accordion.tsx
│   │   ├── alert-dialog.tsx
│   │   ├── alert.tsx
│   │   ├── aspect-ratio.tsx
│   │   ├── avatar.tsx
│   │   ├── badge.tsx
│   │   ├── breadcrumb.tsx
│   │   ├── button-group.tsx
│   │   ├── button.tsx
│   │   ├── calendar.tsx
│   │   ├── card.tsx
│   │   ├── carousel.tsx
│   │   ├── chart.tsx
│   │   ├── checkbox.tsx
│   │   ├── collapsible.tsx
│   │   ├── combobox.tsx
│   │   ├── command.tsx
│   │   ├── context-menu.tsx
│   │   ├── dialog.tsx
│   │   ├── direction.tsx
│   │   ├── drawer.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── empty.tsx
│   │   ├── field.tsx
│   │   ├── hover-card.tsx
│   │   ├── input-group.tsx
│   │   ├── input-otp.tsx
│   │   ├── input.tsx
│   │   ├── item.tsx
│   │   ├── kbd.tsx
│   │   ├── label.tsx
│   │   ├── menubar.tsx
│   │   ├── native-select.tsx
│   │   ├── navigation-menu.tsx
│   │   ├── pagination.tsx
│   │   ├── popover.tsx
│   │   ├── progress.tsx
│   │   ├── radio-group.tsx
│   │   ├── resizable.tsx
│   │   ├── scroll-area.tsx
│   │   ├── select.tsx
│   │   ├── separator.tsx
│   │   ├── sheet.tsx
│   │   ├── sidebar.tsx
│   │   ├── skeleton.tsx
│   │   ├── slider.tsx
│   │   ├── sonner.tsx
│   │   ├── spinner.tsx
│   │   ├── switch.tsx
│   │   ├── table.tsx
│   │   ├── tabs.tsx
│   │   ├── textarea.tsx
│   │   ├── toggle-group.tsx
│   │   ├── toggle.tsx
│   │   └── tooltip.tsx
│   └── useDenounce.ts
├── components.json
├── eslint.config.mjs
├── features
│   ├── auth
│   │   ├── components
│   │   ├── hooks
│   │   └── store
│   └── snippet
│       ├── components
│       ├── hooks
│       └── store
├── hooks
│   └── use-mobile.ts
├── lib
│   ├── api
│   │   ├── auth.ts
│   │   └── snippet.ts
│   ├── constants
│   │   └── query-keys.ts
│   ├── supabase
│   │   ├── client.ts
│   │   └── server.ts
│   └── utils.ts
├── next.config.ts
├── next-env.d.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── providers
│   └── query-provider.tsx
├── proxy.ts
├── public
├── README.md
├── tsconfig.json
└── types
    ├── auth
    │   └── auth.types.ts
    ├── profile
    │   └── profile.types.ts
    └── snippet
        └── snippet.types.ts

```

## ⚙️ Installation

1. Clone the repository

```bash
git clone https://github.com/Mayank9056-MM/snippet_git_vault
cd snippet_git_vault
```

2. Install dependencies

```bash
npm install
```

3. Setup environment variables

⚠️ Never commit Supabase credentials.  
Environment variables must be stored in `.env.local`.

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

4. Run development server

```bash
npm run dev
```

## Supabase Configuration

This project requires the following Supabase setup:

• Enable Row Level Security (RLS) on the `snippets` table  
• Create the following tables:

profiles  
snippets  
snippet_shares

Ensure policies allow users to:

- read public snippets
- modify only their own snippets

## Architecture Decisions

### Next.js App Router

The project uses the Next.js App Router to leverage server and client components effectively.
Server components handle data fetching and routing while client components manage interactive UI logic.

### TanStack Query (Server State Management)

TanStack Query is used to manage server state and asynchronous data fetching.

Responsibilities:

- API data fetching
- Request caching
- Automatic background refetching
- Loading and error state management

Benefits:

- Reduces manual state management
- Improves performance through caching
- Simplifies async data handling

### Zustand (Client State Management)

Zustand is used for client-side UI state management.

Benefits:

- Lightweight and minimal boilerplate
- Simple global state management

### Feature-Based Architecture

The project follows a feature-based folder structure to improve scalability and maintainability.

Benefits:

- Better separation of concerns
- Easier scaling for larger features
- Clear ownership of logic within each feature

### Supabase

Supabase is used as the backend service and database layer.

Responsibilities:

- Authentication (Supabase Auth)
- PostgreSQL database
- Row Level Security (RLS) policies
- API layer for fetching and mutating data

Benefits:

- Eliminates the need for a custom backend server
- Built-in authentication and security
- Real-time database capabilities

Trade-offs:

- Application becomes tightly coupled with Supabase services.

## Live Demo

https://snippet-git-vault-nquomlp1b-mayank9056-mms-projects.vercel.app/login


## 📸 Screenshots

### Dashboard

![Dashboard](./screenshots/dashboard.png)

### Snippet View

![Snippet](./screenshots/snippet-view.png)

### Public Profile

![Profile](./screenshots/profile.png)

## 🛡 Security

- **Supabase Row Level Security (RLS) enabled**
- **Users can only modify their own snippets**
- **Public snippets accessible via share link**

## 👨‍💻 Author

`Mayank Mahajan`
