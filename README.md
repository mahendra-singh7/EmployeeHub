# EmployeeHub

EmployeeHub ek React + TypeScript based employee management application hai. Isme browser-local employee data, employee CRUD, department/designation management, search, filters, sorting, pagination, bulk actions, CSV export, light/dark theme aur font-size preferences available hain.

## Features

* Employee add, view, edit aur delete
* Employee search, department/status/designation filters
* Table sorting aur pagination
* Multiple employees select karke bulk status update/delete
* Filtered employee records CSV me export
* Department aur designation create, view, edit, delete
* Light/dark theme aur small/medium/large font preference
* Desktop sidebar aur mobile navigation
* Browser `localStorage` me data persistence
* Add/edit form validation aur duplicate email check

## Tech Stack

* React 19
* React DOM 19
* TypeScript 6
* Vite 8
* Tailwind CSS 4 / `@tailwindcss/vite`
* Lucide React icons
* ESLint 10

## Run Locally

``` bash
npm install
npm run dev
```

Vite terminal par diya gaya local URL open karein, normally `http://localhost:5173`.

## Validation

``` bash
npm run build
npm run lint
```

## Entry Flow

1. `index.html` me `<div id="root"></div>` application mount point hai.
2. `src/main.tsx` is element ko `createRoot()` se React root banata hai.
3. `StrictMode` development checks enable karta hai.
4. `App` root component application layout aur navigation state manage karta hai.
5. Employee page ke liye `App` `EmployeeList` component render karta hai.

## Important Folders

* `src/App.tsx` \- main layout\, sidebar\, top bar\, settings\, department aur designation management
* `src/pages/` \- employee list/add/edit page wrappers
* `src/components/employees/` \- reusable employee form aur table
* `src/data/employees.ts` \- initial employee seed data
* `src/types/employee.ts` \- shared `Employee` type
* `src/index.css` \- complete application styling aur responsive rules

Detailed Hindi explanation ke liye [PROJECT\_DOCUMENTATION.md](PROJECT_DOCUMENTATION.md) dekhein.