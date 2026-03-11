# Todo App — React + TypeScript

A task management application built with React and TypeScript, matching the provided Figma design.

## Features

- **Add tasks** with a title and description
- **Edit tasks** — update title, description, and status
- **Delete tasks** with a smooth animation
- **Status groups** — In Progress, Pending, Completed (collapsible)
- **Filter tasks** by status (All / In Progress / Pending / Completed)
- **Search tasks** by title or description
- **Persist tasks** in `localStorage` — survives page reloads
- **Animations** — slide-in on add, fade-in on hover actions, slide-out on delete

## Tech Stack

- React 18 + TypeScript (Vite)
- CSS Modules (plain CSS per component)
- `localStorage` for persistence

## Project Structure

```
src/
  components/
    AddTaskForm.tsx / .css   — form to create a new task
    EditTaskForm.tsx / .css  — form to edit an existing task
    TaskList.tsx / .css      — main list view with search & filters
    TaskGroup.tsx / .css     — collapsible group per status
    TaskItem.tsx / .css      — individual task row with hover actions
  hooks/
    useTasks.ts              — all state logic (add/edit/delete/filter/search)
  types/
    index.ts                 — shared TypeScript types
  App.tsx / App.css          — root component & global styles
```

## How to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
# Open http://localhost:5173

# 3. Build for production
npm run build
```

## How to Deploy on GitHub Pages

```bash
# 1. Install gh-pages
npm install --save-dev gh-pages

# 2. Add to package.json → "scripts":
#    "predeploy": "npm run build",
#    "deploy": "gh-pages -d dist"
# Also add: "homepage": "https://<your-username>.github.io/todo-app"

# 3. Push code to GitHub, then run:
npm run deploy
```

Your app will be live at `https://<your-username>.github.io/todo-app`.
