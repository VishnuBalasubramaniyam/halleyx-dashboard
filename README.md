# Halleyx Custom Dashboard Builder

A full-stack React application that lets users build personalized dashboards with drag-and-drop widgets, powered by real Customer Order data.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 + TypeScript | UI framework |
| Vite | Build tool & dev server |
| Tailwind CSS | Styling |
| Zustand | Global state management (with localStorage persistence) |
| react-grid-layout | Drag, drop & resize widgets on canvas |
| Recharts | Bar, Line, Area, Scatter, Pie charts |
| react-hook-form | Form handling & validation |
| react-router-dom | Client-side routing |

---

## Project Structure

```
halleyx-dashboard/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx           # Navigation sidebar
│   │   │   └── TopBar.tsx            # Top header bar
│   │   ├── dashboard/
│   │   │   ├── DashboardPage.tsx     # Main dashboard view (saved widgets)
│   │   │   ├── ConfigureDashboardPage.tsx  # Drag-and-drop canvas editor
│   │   │   ├── WidgetRenderer.tsx    # Routes widget type to correct component
│   │   │   ├── WidgetSettingsPanel.tsx     # Right-side config panel
│   │   │   └── DateFilter.tsx        # Date range dropdown filter
│   │   ├── widgets/
│   │   │   ├── KPIWidget.tsx         # KPI value card
│   │   │   ├── ChartWidget.tsx       # Bar / Line / Area / Scatter charts
│   │   │   ├── PieChartWidget.tsx    # Pie / Donut chart
│   │   │   └── TableWidget.tsx       # Data table
│   │   └── orders/
│   │       ├── CustomerOrderPage.tsx # Orders listing page
│   │       ├── OrderTable.tsx        # Table with context menu (edit/delete)
│   │       └── OrderFormModal.tsx    # Create / Edit order popup form
│   ├── store/
│   │   ├── useOrderStore.ts          # Zustand store for customer orders
│   │   └── useDashboardStore.ts      # Zustand store for dashboard layout
│   ├── types/
│   │   └── index.ts                  # All TypeScript interfaces & types
│   ├── utils/
│   │   └── dataUtils.ts              # Date filtering, KPI aggregation, chart data builders
│   ├── App.tsx                       # Root component with routing
│   ├── main.tsx                      # React entry point
│   └── index.css                     # Global styles + Tailwind
├── index.html
├── tailwind.config.js
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## Getting Started

### Prerequisites

Make sure you have these installed on your machine:

- **Node.js** v18 or higher → https://nodejs.org
- **npm** v9 or higher (comes with Node.js)
- **Git** → https://git-scm.com

Check your versions:
```bash
node -v
npm -v
git --version
```

### Installation & Running Locally

```bash
# 1. Clone the repo (after you push it — see GitHub section below)
git clone https://github.com/YOUR_USERNAME/halleyx-dashboard.git

# 2. Navigate into the project folder
cd halleyx-dashboard

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open your browser at: **http://localhost:5173**

---

## Features

### Dashboard
- Default empty state with a "Configure Dashboard" prompt
- Date filter: All time / Today / Last 7, 30, 90, 365 days
- Saved dashboard persists across page refreshes (localStorage)
- Click **Configure Dashboard** to enter the canvas editor

### Dashboard Configuration
- Widget palette on the left (Charts, Tables, KPIs)
- Click any widget type to add it to the canvas
- Drag widgets to reorder; resize from the bottom-right corner
- Hover a widget to reveal **Settings** (⚙) and **Delete** (🗑) icons
- Settings panel opens on the right to configure each widget
- Click **Save Configuration** to return to the dashboard view

### Widget Types

| Widget | Config Options |
|---|---|
| KPI Value | Metric, Aggregation (Sum / Average / Count), Data Format, Decimal Precision |
| Bar / Line / Area / Scatter | X-Axis, Y-Axis, Chart Color, Show Data Labels |
| Pie Chart | Chart Data field, Show Legend |
| Table | Displays all Customer Order columns automatically |

### Customer Orders
- Create orders via popup form with full validation
- All mandatory fields show "Please fill the field" on submit
- Total Amount auto-calculated (Quantity × Unit Price, read-only)
- Hover any row → click ⋮ for Edit or Delete context menu
- Delete shows a confirmation dialog before removing

---

## Available Scripts

```bash
npm run dev        # Start development server (http://localhost:5173)
npm run build      # Build for production (outputs to /dist)
npm run preview    # Preview the production build locally
```

---

## Pushing to GitHub — Step by Step

### Step 1: Create a GitHub account
Go to https://github.com and sign up if you don't have an account.

### Step 2: Create a new repository on GitHub
1. Click the **+** icon (top right) → **New repository**
2. Set the repository name: `halleyx-dashboard`
3. Leave it **Public** or set to **Private** (your choice)
4. **Do NOT** check "Add a README file" (we already have one)
5. Click **Create repository**

### Step 3: Initialize Git in your project folder
Open a terminal inside your `halleyx-dashboard` folder and run:

```bash
# Initialize git
git init

# Add all files to staging
git add .

# Create your first commit
git commit -m "Initial commit: Halleyx Custom Dashboard Builder"
```

### Step 4: Connect to GitHub and push

Copy the repository URL from GitHub (it looks like `https://github.com/YOUR_USERNAME/halleyx-dashboard.git`), then run:

```bash
# Add the GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/halleyx-dashboard.git

# Rename branch to main (GitHub default)
git branch -M main

# Push to GitHub
git push -u origin main
```

### Step 5: Verify
Go to `https://github.com/YOUR_USERNAME/halleyx-dashboard` — you should see all your files there.

---

## Add a .gitignore (Important!)

Before pushing, make sure you have a `.gitignore` file so you don't upload `node_modules` (which is very large). Create a file called `.gitignore` in the root of your project with this content:

```
# Dependencies
node_modules/
.pnp
.pnp.js

# Build output
dist/
dist-ssr/

# Local env files
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Editor
.vscode/
.idea/
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

# OS
.DS_Store
Thumbs.db
```

---

## Deploying (Optional)

### Deploy to Vercel (Recommended — Free)

1. Go to https://vercel.com and sign in with GitHub
2. Click **Add New Project**
3. Import your `halleyx-dashboard` repository
4. Framework will be auto-detected as **Vite**
5. Click **Deploy**

Your app will be live at `https://halleyx-dashboard.vercel.app` (or similar).

### Deploy to Netlify (Alternative — Free)

```bash
# Build the project
npm run build

# The /dist folder is your deployable output
```

1. Go to https://netlify.com
2. Drag and drop the `/dist` folder onto the Netlify dashboard
3. Done — your app is live instantly

---

## License

MIT — free to use and modify.
