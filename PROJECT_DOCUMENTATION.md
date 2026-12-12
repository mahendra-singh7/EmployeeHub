# EmployeeHub - Learning and Technical Reference

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Technology Stack](#2-technology-stack)
3. [Current Project Structure](#3-current-project-structure)
4. [Commands and Setup](#4-commands-and-setup)
5. [Command Reference](#5-command-reference)
6. [React and TypeScript Topics](#6-react-and-typescript-topics)
7. [Stage-by-Stage Implementation](#7-stage-by-stage-implementation)
8. [Learning Notes](#8-learning-notes)
9. [Common Mistakes and Solutions](#9-common-mistakes-and-solutions)
10. [Interview Questions and Answers](#10-interview-questions-and-answers)

---

## 1. Project Overview

EmployeeHub is a beginner-friendly employee management CRUD application.

Planned features:

- Employee list
- Employee search
- Department filter
- Add employee
- Edit employee
- Delete employee
- Employee details
- Local Storage persistence
- React Router navigation
- Responsive Tailwind CSS interface

Only features explicitly implemented in completed stages are documented as completed.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| React | Builds reusable user interface components |
| React DOM | Renders React components in the browser |
| TypeScript | Adds static types to JavaScript code |
| Vite | Provides the development server and build tooling |
| Tailwind CSS | Provides utility-based styling |
| React Router DOM | Provides page routing in a single-page application |
| Browser Local Storage | Stores data in the user's browser |

No Redux or additional state-management library is used.

## 3. Current Project Structure

```text
employee-management/
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── types/
│   ├── hooks/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

Current purpose of folders:

- `components/`: Reusable UI components will be placed here.
- `pages/`: Route-level employee pages will be placed here.
- `services/`: CRUD and Local Storage logic will be placed here.
- `types/`: Shared TypeScript interfaces and types will be placed here.
- `hooks/`: Reusable custom hooks will be placed here if needed.

These folders have been created for upcoming stages and do not indicate that unused code has been implemented inside them.

## 4. Commands and Setup

### 4.1 Initialize a Vite React TypeScript Project

The standard initialization command is:

```bash
npm create vite@latest employee-management
```

Purpose:

- Downloads or invokes Vite project scaffolding.
- Creates the initial React project files.
- The project template includes TypeScript support when the React + TypeScript template is selected.

This project already existed and was continued from the EmployeeHub workspace. The command is recorded here as the standard setup command.

### 4.2 Install Dependencies

```bash
npm install
```

Purpose:

- Reads `package.json`.
- Downloads dependencies listed in `dependencies` and `devDependencies`.
- Creates or updates `node_modules`.
- Creates or updates `package-lock.json`.

This command was run during Stage 1 after dependency cleanup.

### 4.3 Install React Router DOM

```bash
npm install react-router-dom
```

Purpose:

- Installs routing support for browser navigation.
- Enables `BrowserRouter`, `Routes`, `Route`, `Link`, `useNavigate`, and `useParams`.

React Router DOM is currently declared as a dependency, while full routing implementation belongs to a later stage.

### 4.4 Install Tailwind CSS with Vite

```bash
npm install tailwindcss @tailwindcss/vite
```

Purpose:

- Installs the Tailwind CSS package.
- Installs the Vite integration plugin.

Tailwind CSS is configured in `vite.config.ts` and imported in `src/index.css`.

### 4.5 Start the Development Server

```bash
npm run dev
```

Purpose:

- Runs the Vite development server.
- Watches source files.
- Opens the application with hot reload.
- Displays a local URL, normally `http://localhost:5173`.

### 4.6 Create a Production Build

```bash
npm run build
```

Purpose:

- Runs TypeScript project compilation.
- Runs the Vite production build.
- Creates optimized output in `dist/`.

The build command was run in Stage 1 and passed.

### 4.7 Run Linting

```bash
npm run lint
```

Purpose:

- Runs ESLint across the project.
- Reports code-quality and React hook issues.

The lint command was run in Stage 1 and passed.

### 4.8 Preview the Production Build

```bash
npm run preview
```

Purpose:

- Starts a local server for the previously created `dist/` output.
- Helps verify the production build locally.

## 5. Command Reference

| Command | Purpose |
|---|---|
| `npm create vite@latest employee-management` | Standard command for initializing a Vite project |
| `npm install` | Installs package dependencies |
| `npm install react-router-dom` | Installs React Router DOM |
| `npm install tailwindcss @tailwindcss/vite` | Installs Tailwind CSS and Vite integration |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Compiles TypeScript and creates a production build |
| `npm run lint` | Runs ESLint checks |
| `npm run preview` | Previews the production build locally |

## 6. React and TypeScript Topics

### 6.1 React Components

Meaning:

A component is a reusable function that returns UI.

Why used:

Components keep the application organized and let us create small, understandable pieces of interface.

Where used in completed stages:

- `src/App.tsx`
- `src/main.tsx`

Implementation:

```tsx
export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="text-3xl font-bold text-slate-900">
          Employee Management CRUD
        </h1>
      </main>
    </div>
  )
}
```

`App` is a function component. React calls this function and renders the returned JSX in the browser.

### 6.2 JSX

Meaning:

JSX is a syntax that allows HTML-like markup inside TypeScript/JavaScript React files.

Why used:

It makes UI structure readable and easy to write.

Where used:

- `src/App.tsx`
- `src/main.tsx`

Example:

```tsx
<h1 className="text-3xl font-bold">Employee Management CRUD</h1>
```

JSX is converted into JavaScript by Vite and the React plugin.

### 6.3 StrictMode

Meaning:

`StrictMode` enables extra development checks for React components.

Why used:

It helps identify unsafe or unexpected behavior during development.

Where used:

- `src/main.tsx`

Implementation:

```tsx
<StrictMode>
  <BrowserRouter>
    <App />
  </BrowserRouter>
</StrictMode>
```

StrictMode should not change intentional production behavior, though it may repeat certain development-only function calls.

### 6.4 BrowserRouter

Meaning:

`BrowserRouter` enables browser-based routing inside a React application.

Why used:

It prepares the application for navigation between `/employees`, `/employees/add`, and edit routes.

Where used:

- `src/main.tsx`

Implementation:

```tsx
<BrowserRouter>
  <App />
</BrowserRouter>
```

The complete route definitions will be implemented in Stage 8.

### 6.5 Tailwind CSS

Meaning:

Tailwind CSS provides utility classes for common CSS rules.

Why used:

It allows rapid, consistent interface styling without maintaining a separate CSS class for every small layout rule.

Where used:

- `src/App.tsx`
- `src/index.css`
- `vite.config.ts`

Configuration:

```tsx
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

CSS import:

```css
@import "tailwindcss";
```

Examples:

- `min-h-screen`: minimum height is the full viewport
- `bg-slate-50`: light slate background
- `mx-auto`: horizontally centered element
- `px-6`: horizontal padding
- `text-3xl`: large heading text
- `text-slate-600`: medium-light slate text

### 6.6 TypeScript

Meaning:

TypeScript adds static type checking to JavaScript.

Why used:

It helps catch incorrect values and missing properties before runtime.

Where used:

- React components
- Planned interfaces in `src/types`
- Vite and TypeScript configuration

Current Stage 1 example:

```tsx
export default function App() {
  return <h1>Employee Management CRUD</h1>
}
```

Employee interfaces and typed props will be documented after they are implemented in later stages.

### 6.7 createRoot and React DOM

Meaning:

`createRoot` tells React where to render the application in the browser.

Why used:

An HTML element needs to act as the React application's mounting point.

Where used:

- `src/main.tsx`
- `index.html`

Implementation:

```tsx
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
```

The `!` is a TypeScript non-null assertion. It tells TypeScript that `document.getElementById('root')` should exist.

### 6.8 Components and Props

Meaning:

- A component is a reusable function that returns JSX.
- Props are values passed from a parent component to a child component.

Why used:

`PageHeader` and `EmployeeTable` separate the heading and table responsibilities. This makes the code easier to read and reuse.

Where used:

- `src/components/common/PageHeader.tsx`
- `src/components/employees/EmployeeTable.tsx`
- `src/pages/EmployeeList.tsx`

Implementation:

```tsx
interface PageHeaderProps {
  title: string
  description: string
}

export default function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  )
}
```

Usage:

```tsx
<PageHeader
  title="Employees"
  description="Manage employee records and team information."
/>
```

`title` and `description` are props. The parent sends values, and the child reads them through destructuring.

### 6.9 TypeScript Interfaces

Meaning:

An interface describes the shape of an object.

Why used:

It ensures every employee object contains the fields required by the table.

Where used:

- `src/types/employee.ts`
- `src/components/employees/EmployeeTable.tsx`
- `src/data/employees.ts`

Implementation:

```tsx
export interface Employee {
  id: string
  name: string
  email: string
  phone: string
  department: string
  designation: string
  joiningDate: string
}
```

This does not create data. It only defines what an `Employee` object must look like.

### 6.10 Arrays and Objects

Meaning:

- An array is an ordered list of values.
- An object stores related values with named properties.

Why used:

The sample employee list is an array, and each employee is an object.

Where used:

- `src/data/employees.ts`
- `src/pages/EmployeeList.tsx`
- `src/components/employees/EmployeeTable.tsx`

Example:

```tsx
const employee = {
  id: 'EMP-1001',
  name: 'Olivia Rhye',
  department: 'Engineering',
}

const employees = [employee]
```

### 6.11 Lists and Keys

Meaning:

React uses `map()` to convert an array into a list of JSX elements. A `key` helps React identify each row.

Why used:

The employee table needs one row for every employee object.

Where used:

- `src/components/employees/EmployeeTable.tsx`

Implementation:

```tsx
{employees.map((employee) => (
  <tr key={employee.id}>
    <td>{employee.name}</td>
  </tr>
))}
```

`employee.id` is used as the key because it should uniquely identify an employee.

### 6.12 Conditional Rendering

Meaning:

Conditional rendering displays different JSX based on a condition.

Why used:

The table needs a readable empty state when the employee array has no records.

Where used:

- `src/components/employees/EmployeeTable.tsx`

Implementation:

```tsx
if (employees.length === 0) {
  return (
    <div>
      <h2>No employees found</h2>
    </div>
  )
}
```

### 6.13 useState

Meaning:

`useState` lets a component store values that can change over time and trigger a UI re-render.

Why used:

The Add Employee form needs controlled input values, validation errors, form visibility and the current employee list.

Where used:

- `src/components/employees/EmployeeForm.tsx`
- `src/pages/EmployeeList.tsx`

Implementation:

```tsx
const [form, setForm] = useState<EmployeeFormValues>(initialValues)
const [error, setError] = useState('')
const [showAddForm, setShowAddForm] = useState(false)
```

`useState` returns two values:

1. The current state value.
2. A function that updates the value.

Example:

```tsx
setError('Department is required.')
```

Calling the setter updates state and React renders the component again.

### 6.14 Controlled Form Inputs

Meaning:

A controlled input uses React state as its value and updates that state through `onChange`.

Why used:

The form should always show the latest typed value and that value should be available for validation and submission.

Where used:

- `src/components/employees/EmployeeForm.tsx`

Implementation:

```tsx
<input
  value={form.name}
  onChange={(event) => updateField('name', event.target.value)}
/>
```

Flow:

1. User types into the input.
2. Browser creates a change event.
3. `event.target.value` contains the new text.
4. `updateField` copies state and updates `form.name`.
5. React renders the input with the new value.

### 6.15 Event Handling

Meaning:

Event handlers run JavaScript in response to user actions.

Why used:

The project handles input changes, form submission and button clicks.

Where used:

- `src/components/employees/EmployeeForm.tsx`
- `src/pages/EmployeeList.tsx`

Examples:

```tsx
onChange={(event) => updateField('name', event.target.value)}
onSubmit={handleSubmit}
onClick={() => setShowAddForm(true)}
```

For form submission:

```tsx
function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault()
}
```

`preventDefault()` stops the browser from refreshing the page through normal form submission.

### 6.16 Form Validation

Meaning:

Validation checks user input before the data is accepted.

Why used:

Invalid names, emails, phone numbers, departments and joining dates should not be stored.

Where used:

- `src/components/employees/EmployeeForm.tsx`

Validation currently checks:

- Name length
- Email format
- Phone format and digit count
- Department selection
- Designation length
- Joining date presence and future-date restriction
- Duplicate email

Example:

```tsx
if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
  setError('Enter a valid email address.')
  return
}
```

The function stops execution with `return` when invalid data is found.

### 6.17 `some()`, `reduce()` and Immutable Array Updates

Meaning:

- `some()` checks whether at least one array item matches a condition.
- `reduce()` combines array values into one result.
- Immutable updates create a new array instead of changing the old array directly.

Why used:

- `some()` prevents duplicate email addresses.
- `reduce()` finds the highest employee ID number.
- `[...current, newEmployee]` adds an employee without mutating the existing state array.

Where used:

- `src/components/employees/EmployeeForm.tsx`
- `src/pages/EmployeeList.tsx`

Duplicate check:

```tsx
employees.some((employee) => employee.email.toLowerCase() === email)
```

ID calculation:

```tsx
const highestId = employeeList.reduce((highest, employee) => {
  const number = Number(employee.id.replace(/\D/g, ''))
  return Number.isNaN(number) ? highest : Math.max(highest, number)
}, 1000)
```

Immutable add:

```tsx
setEmployeeList((current) => [...current, newEmployee])
```

### 6.18 `useMemo`

Meaning:

`useMemo` remembers a calculated value until one of its dependencies changes.

Why used:

The employee department list and filtered employee array should only be recalculated when the employee list or filter values change.

Where used:

- `src/pages/EmployeeList.tsx`

Implementation:

```tsx
const filteredEmployees = useMemo(() => {
  return employeeList.filter((employee) => {
    // Search and department conditions
  })
}, [employeeList, search, departmentFilter])
```

The calculation runs initially and again whenever `employeeList`, `search`, or `departmentFilter` changes.

### 6.19 `filter()`

Meaning:

`filter()` creates a new array containing only items that satisfy a condition.

Why used:

Search and department filtering need to remove employees that do not match the selected criteria.

Where used:

- `src/pages/EmployeeList.tsx`

Implementation:

```tsx
const filteredEmployees = employeeList.filter((employee) => {
  const matchesSearch = employee.name
    .toLowerCase()
    .includes(search.trim().toLowerCase())

  const matchesDepartment = departmentFilter === ''
    || employee.department === departmentFilter

  return matchesSearch && matchesDepartment
})
```

`filter()` never mutates the original array.

### 6.20 `find()` and Immutable `map()` Updates

Meaning:

- `find()` returns the first array item that matches a condition.
- `map()` creates a new array by transforming each item.
- Immutable updates replace an object in state without directly changing the original array.

Why used:

- `find()` locates the employee selected for editing.
- `map()` replaces only the matching employee during update.

Where used:

- `src/pages/EmployeeList.tsx`
- `src/pages/EditEmployee.tsx`

Implementation:

```tsx
const editingEmployee = employeeList.find(
  (employee) => employee.id === editingEmployeeId,
)
```

The result is one matching employee object or `undefined`.

Immutable update:

```tsx
setEmployeeList((current) =>
  current.map((employee) =>
    employee.id === updatedEmployee.id
      ? updatedEmployee
      : employee,
  ),
)
```

Every non-matching employee is returned unchanged. The matching employee is replaced with the updated object.

## 7. Stage-by-Stage Implementation

### Stage 1: Project Setup - Completed

#### What we created

- A Vite React + TypeScript project structure.
- Tailwind CSS integration.
- React Router DOM dependency.
- A basic `App` screen.
- A simple folder structure for upcoming stages.

#### Files created or modified

| File | Purpose |
|---|---|
| `src/main.tsx` | Mounts React and wraps the app with `StrictMode` and `BrowserRouter` |
| `src/App.tsx` | Displays the initial Stage 1 interface |
| `src/index.css` | Imports Tailwind CSS and contains global base styles |
| `vite.config.ts` | Registers React and Tailwind Vite plugins |
| `package.json` | Lists project dependencies and scripts |
| `README.md` | Contains basic project information |

#### `src/main.tsx`

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
```

Flow:

1. `main.tsx` imports React, React DOM, routing, CSS and `App`.
2. `createRoot` finds `index.html`'s `root` element.
3. `App` is rendered inside `BrowserRouter`.
4. `StrictMode` enables development checks.

#### `vite.config.ts`

```tsx
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

Flow:

- The React plugin supports JSX and Fast Refresh.
- The Tailwind plugin processes Tailwind utilities.
- Vite combines them into the development and build processes.

#### `src/App.tsx`

```tsx
export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="text-3xl font-bold text-slate-900">
          Employee Management CRUD
        </h1>
        <p className="mt-3 text-slate-600">
          Stage 1 setup is ready. Employee list and forms will be built next.
        </p>
      </main>
    </div>
  )
}
```

Real-world meaning:

The outer `<div>` controls the complete page background. The `<main>` element contains the primary content and keeps it centered with a maximum width.

#### Stage 1 verification

Verified commands:

```bash
npm run build
npm run lint
```

Both commands passed.

### Stage 2: UI Structure - Not Implemented Yet
### Stage 2: UI Structure - Completed

#### What we created

- A reusable `PageHeader` component.
- A reusable `EmployeeTable` component.
- A sample employee data array.
- An `Employee` TypeScript interface.
- The Employee List page.
- A clean application header.
- Professional table, action buttons, count, and empty state UI.

No CRUD behavior, search, routing, or Local Storage is implemented in this stage.

#### Files created or modified

| File | Purpose |
|---|---|
| `src/types/employee.ts` | Defines the Employee object shape |
| `src/data/employees.ts` | Provides temporary sample employee records |
| `src/components/common/PageHeader.tsx` | Reusable page title component |
| `src/components/employees/EmployeeTable.tsx` | Renders employee rows and table actions |
| `src/pages/EmployeeList.tsx` | Combines the header, count and table |
| `src/App.tsx` | Renders the application header and Employee List page |

#### Employee interface

`src/types/employee.ts`:

```tsx
export interface Employee {
  id: string
  name: string
  email: string
  phone: string
  department: string
  designation: string
  joiningDate: string
}
```

The interface provides beginner-friendly typing for every employee object.

#### Temporary employee data

`src/data/employees.ts` exports an array of employee objects:

```tsx
export const employees: Employee[] = [
  {
    id: 'EMP-1001',
    name: 'Olivia Rhye',
    // other employee fields
  },
]
```

The array currently acts only as temporary UI data. It will become state and then be synchronized with Local Storage in later stages.

#### Page header component

`src/components/common/PageHeader.tsx` receives props:

```tsx
interface PageHeaderProps {
  title: string
  description: string
}
```

Data flow:

1. `EmployeeList` supplies `title` and `description`.
2. React passes those values through props.
3. `PageHeader` returns heading and description JSX.

#### Employee table component

`src/components/employees/EmployeeTable.tsx` receives an array through props:

```tsx
interface EmployeeTableProps {
  employees: Employee[]
}
```

It first checks the array:

```tsx
if (employees.length === 0) {
  return <div>No employees found</div>
}
```

If records exist, it uses `map()`:

```tsx
{employees.map((employee) => (
  <tr key={employee.id}>
    <td>{employee.id}</td>
    <td>{employee.name}</td>
  </tr>
))}
```

Each row displays:

- Employee ID
- Name
- Email
- Department
- Designation
- Edit action
- Delete action

The Edit and Delete buttons are visual placeholders in Stage 2. Their behavior will be implemented in later stages.

#### Employee list page

`src/pages/EmployeeList.tsx` receives no props. It imports the temporary employee array and passes it to `EmployeeTable`:

```tsx
<PageHeader
  title="Employees"
  description="Manage employee records and team information."
/>

<p>Total employees: {employees.length}</p>

<EmployeeTable employees={employees} />
```

Component communication:

```text
App
 └── EmployeeList
      ├── PageHeader
      └── EmployeeTable
           └── employee map rows
```

#### Stage 2 verification

Verified commands:

```bash
npm run build
npm run lint
```

Both commands passed.

### Stage 3: Add Employee - Completed

#### What we created

- A reusable `EmployeeForm` component.
- An Add Employee page component.
- Controlled inputs for all Stage 3 fields.
- Custom validation messages.
- Duplicate email validation.
- In-memory employee state.
- A generated employee ID.
- Success feedback after adding an employee.
- Cancel behavior to return to the employee list.

Local Storage and route navigation are intentionally not implemented until Stages 7 and 8.

#### Files created or modified

| File | Purpose |
|---|---|
| `src/components/employees/EmployeeForm.tsx` | Reusable controlled employee form |
| `src/pages/AddEmployee.tsx` | Add Employee page wrapper |
| `src/pages/EmployeeList.tsx` | Stores employee state and handles form display |

#### Employee form values

The form uses a `EmployeeFormValues` type derived from the `Employee` interface:

```tsx
export type EmployeeFormValues = Omit<Employee, 'id'>
```

`Omit<Employee, 'id'>` means:

- Reuse every employee field except `id`.
- The form manages the fields, while the parent generates the ID.

#### Controlled form state

`src/components/employees/EmployeeForm.tsx`:

```tsx
const [form, setForm] = useState<EmployeeFormValues>(initialValues)
const [error, setError] = useState('')
```

Every input reads its value from `form`:

```tsx
value={form.name}
```

And every input updates `form` through `onChange`:

```tsx
onChange={(event) => updateField('name', event.target.value)}
```

The shared update function uses an object copy:

```tsx
function updateField(field: keyof EmployeeFormValues, value: string) {
  setError('')
  setForm((current) => ({ ...current, [field]: value }))
}
```

`[field]` is a computed property name. For example, if `field` is `"name"`, React updates `current.name`.

#### Form submission

On submit:

1. The browser event is prevented from refreshing the page.
2. Values are trimmed.
3. Email is converted to lowercase.
4. Every validation check runs.
5. Duplicate email is checked.
6. `onSubmit(values)` sends valid data to the parent.

```tsx
function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault()

  const name = form.name.trim()
  const email = form.email.trim().toLowerCase()
}
```

#### Meaningful validation messages

The form displays validation feedback through state:

```tsx
{error && (
  <div role="alert">
    {error}
  </div>
)}
```

Examples:

- `"Name must contain at least 2 characters."`
- `"Enter a valid email address."`
- `"Department is required."`
- `"Joining date cannot be in the future."`
- `"This email address is already in use."`

#### Adding the employee

`src/pages/EmployeeList.tsx` owns the employee array:

```tsx
const [employeeList, setEmployeeList] = useState<Employee[]>(employees)
```

When valid form values arrive:

```tsx
function handleAddEmployee(values: EmployeeFormValues) {
  const highestId = employeeList.reduce((highest, employee) => {
    const number = Number(employee.id.replace(/\D/g, ''))
    return Number.isNaN(number) ? highest : Math.max(highest, number)
  }, 1000)

  const newEmployee: Employee = {
    id: `EMP-${highestId + 1}`,
    ...values,
  }

  setEmployeeList((current) => [...current, newEmployee])
  setShowAddForm(false)
  setNotice(`${newEmployee.name} was added successfully.`)
}
```

The add flow:

```text
Add Employee button
  -> setShowAddForm(true)
  -> EmployeeList renders AddEmployee
  -> EmployeeForm controlled fields update
  -> handleSubmit validates values
  -> onSubmit sends values to EmployeeList
  -> handleAddEmployee generates ID and updates array
  -> table renders the new employee
```

#### Component communication

```text
EmployeeList
  -> AddEmployee
       -> EmployeeForm
            -> onSubmit(values)
       -> onCancel
```

Props are used for communication:

- `EmployeeList` passes the employee array to `AddEmployee`.
- `AddEmployee` passes the array and callbacks to `EmployeeForm`.
- `EmployeeForm` sends valid values back to `EmployeeList` through `onSubmit`.
- `EmployeeList` renders the updated table after state changes.

#### Stage 3 verification

Verified commands:

```bash
npm run build
npm run lint
```

Both commands passed.

No Stage 3 code is documented as completed.

### Stage 4: Display and Manage Data - Completed

#### What we created

- A controlled employee search input.
- A department filter dropdown.
- A Clear button for both filters.
- Unique department options derived from employee records.
- Live filtered employee count.
- Combined search and department filtering.
- A proper empty state for unmatched filters.
- Memoized department and employee calculations.

Edit and Delete behavior remains for later stages. Local Storage remains for Stage 7.

#### Files modified

| File | Purpose |
|---|---|
| `src/pages/EmployeeList.tsx` | Owns search/filter state and filtered employee calculation |
| `src/components/employees/EmployeeTable.tsx` | Displays the filtered employee array and updated empty-state text |

#### Search state

`src/pages/EmployeeList.tsx` stores search text:

```tsx
const [search, setSearch] = useState('')
```

The controlled input updates state:

```tsx
<input
  type="search"
  value={search}
  onChange={(event) => setSearch(event.target.value)}
/>
```

Search is used for:

- Employee ID
- Name
- Email
- Department
- Designation

#### Department filter state

```tsx
const [departmentFilter, setDepartmentFilter] = useState('')
```

An empty department value means "All departments".

#### Unique department options

Department options are calculated from the actual employee array:

```tsx
const departments = useMemo(
  () => Array.from(
    new Set(employeeList.map((employee) => employee.department)),
  ).sort(),
  [employeeList],
)
```

How it works:

1. `map()` creates an array of department strings.
2. `new Set()` removes duplicate department strings.
3. `Array.from()` converts the Set back into an array.
4. `sort()` arranges names alphabetically.
5. `useMemo()` recalculates only when `employeeList` changes.

#### Filtering employees

The filtered array is calculated with `useMemo` and `filter()`:

```tsx
const filteredEmployees = useMemo(() => {
  const normalizedSearch = search.trim().toLowerCase()

  return employeeList.filter((employee) => {
    const matchesSearch = normalizedSearch.length === 0
      || [
        employee.id,
        employee.name,
        employee.email,
        employee.department,
        employee.designation,
      ].some((value) => value.toLowerCase().includes(normalizedSearch))

    const matchesDepartment = departmentFilter === ''
      || employee.department === departmentFilter

    return matchesSearch && matchesDepartment
  })
}, [employeeList, search, departmentFilter])
```

Both conditions must be true because the final return is:

```tsx
return matchesSearch && matchesDepartment
```

Practical example:

- Search = `"olivia"`
- Department = `"Engineering"`
- A row appears only if it matches both values.

#### Live count

The page now shows visible and total employee counts:

```tsx
Showing {filteredEmployees.length} of {employeeList.length} employees
```

Example:

```text
Showing 1 of 4 employees
```

The count automatically changes as search or department state changes.

#### Clearing filters

The Clear button only appears when a filter is active:

```tsx
{(search || departmentFilter) && (
  <button
    type="button"
    onClick={() => {
      setSearch('')
      setDepartmentFilter('')
    }}
  >
    Clear
  </button>
)}
```

Resetting both states makes the complete employee array visible again.

#### Empty state

If the filtered array is empty, `EmployeeTable` returns the empty-state UI:

```tsx
if (employees.length === 0) {
  return (
    <div>
      <h2>No employees found</h2>
      <p>Try another search or change the department filter.</p>
    </div>
  )
}
```

#### Data flow

```text
employeeList state
  -> search state
  -> departmentFilter state
  -> useMemo filters employeeList
  -> filteredEmployees
  -> EmployeeTable receives filteredEmployees
  -> matching rows or empty state
```

#### Stage 4 verification

Verified commands:

```bash
npm run build
npm run lint
```

Both commands passed.

No Stage 4 code is documented as completed.

### Stage 5: Edit Employee - Completed

#### What we created

- An Edit Employee page.
- Edit action handling in the employee table.
- Existing employee values loaded into the reusable form.
- Update of only the selected employee.
- Duplicate email validation that excludes the employee being edited.
- Success feedback after update.
- Cancel behavior to return to the employee list.

React Router URL editing remains for Stage 8. Local Storage remains for Stage 7.

#### Files created or modified

| File | Purpose |
|---|---|
| `src/pages/EditEmployee.tsx` | Prepares values for editing and submits the updated employee |
| `src/pages/EmployeeList.tsx` | Tracks the selected employee and replaces updated state |
| `src/components/employees/EmployeeTable.tsx` | Sends the selected employee to the edit handler |
| `src/components/employees/EmployeeForm.tsx` | Loads initial values and allows excluding the current employee from duplicate-email checks |

#### Selected employee state

`src/pages/EmployeeList.tsx` stores the selected employee ID:

```tsx
const [editingEmployeeId, setEditingEmployeeId] = useState('')
```

The table receives a callback:

```tsx
<EmployeeTable
  employees={filteredEmployees}
  onEdit={handleEditEmployee}
/>
```

When Edit is clicked, the table calls:

```tsx
onEdit(employee)
```

The parent stores the ID:

```tsx
function handleEditEmployee(employee: Employee) {
  setNotice('')
  setEditingEmployeeId(employee.id)
}
```

#### Finding the selected employee

The selected employee is found using `find()`:

```tsx
const editingEmployee = employeeList.find(
  (employee) => employee.id === editingEmployeeId,
)
```

The Edit page is rendered only when a matching employee exists:

```tsx
if (editingEmployee) {
  return (
    <EditEmployee
      employee={editingEmployee}
      employees={employeeList}
      onUpdate={handleUpdateEmployee}
      onCancel={() => setEditingEmployeeId('')}
    />
  )
}
```

#### Reusing the employee form

`src/pages/EditEmployee.tsx` creates initial values from the existing employee:

```tsx
const initialValues: EmployeeFormValues = {
  name: employee.name,
  email: employee.email,
  phone: employee.phone,
  department: employee.department,
  designation: employee.designation,
  joiningDate: employee.joiningDate,
}
```

The reusable form receives those values:

```tsx
<EmployeeForm
  employees={employees}
  initialValues={initialValues}
  excludeEmployeeId={employee.id}
  submitLabel="Save Changes"
  onSubmit={handleUpdate}
  onCancel={onCancel}
/>
```

The form uses this state initialization:

```tsx
const [form, setForm] = useState<EmployeeFormValues>(initialValues)
```

As a result, existing employee values appear immediately in the form fields.

#### Updating objects immutably

The Edit page combines the existing employee and submitted values:

```tsx
onUpdate({
  ...employee,
  ...values,
})
```

The existing `id` remains unchanged because `values` does not contain an ID.

The parent replaces the matching record with `map()`:

```tsx
setEmployeeList((current) =>
  current.map((employee) =>
    employee.id === updatedEmployee.id
      ? updatedEmployee
      : employee,
  ),
)
```

Result:

- Matching employee is replaced with updated values.
- Other employees are returned unchanged.
- The original array is not directly mutated.

#### Duplicate email handling for edit

The form receives `excludeEmployeeId`:

```tsx
excludeEmployeeId?: string
```

Duplicate checks exclude the currently edited employee:

```tsx
employees.some((employee) =>
  employee.id !== excludeEmployeeId
  && employee.email.toLowerCase() === email,
)
```

This allows the employee to keep its existing email. Another employee's email is still rejected.

#### Edit data flow

```text
Edit button
  -> EmployeeTable calls onEdit(employee)
  -> editingEmployeeId state changes
  -> find() selects employee
  -> EditEmployee receives employee
  -> EmployeeForm loads initialValues
  -> user changes fields
  -> handleSubmit validates values
  -> handleUpdate merges employee and values
  -> map() replaces matching array item
  -> employee list renders updated data
```

#### Stage 5 verification

Verified commands:

```bash
npm run build
npm run lint
```

Both commands passed.

No Stage 5 code is documented as completed.

### Stage 6: Delete Employee - Completed

#### What we created

- A Delete action in the employee table.
- A centered confirmation dialog before deletion.
- Immutable removal of the selected employee.
- Success feedback after deletion.

Delete remains in React state until Local Storage is implemented in Stage 7.

#### Files created or modified

| File | Purpose |
|---|---|
| `src/pages/EmployeeList.tsx` | Confirms deletion and removes the selected employee from state |
| `src/components/employees/EmployeeTable.tsx` | Sends the selected employee to the delete handler |

#### Delete data flow

```text
Delete button
  -> EmployeeTable calls onDelete(employee)
  -> centered delete confirmation dialog opens
  -> Cancel closes the dialog
  -> Delete Employee confirms and filter() removes the matching employee
  -> employee list renders without the deleted record
  -> success notice displays
```

The delete handler uses `filter()` so the original employee array is not mutated:

```tsx
setEmployeeList((current) =>
  current.filter((currentEmployee) => currentEmployee.id !== employee.id),
)
```

### Stage 7: Local Storage - Not Implemented Yet

No Stage 7 code is documented as completed.

### Stage 8: Routing - Not Implemented Yet

Routing dependency exists, but route implementation is not complete and is not documented as completed.

### Stage 9: Final Improvements - Not Implemented Yet

Final responsive improvements and full testing remain for later stages.

## 8. Learning Notes

### React Component

Socho component ek reusable box hai. Agar ek button ka design ek baar bana liya, to multiple places par usi button component ko use kar sakte hain.

### JSX

JSX HTML jaisa lagta hai, but ye JavaScript ke andar likha jata hai. Example:

```tsx
const title = 'Employee Management'
return <h1>{title}</h1>
```

Curly braces `{}` JavaScript expression ko JSX ke andar evaluate karte hain.

### Tailwind CSS

Normal CSS mein:

```css
.heading {
  font-size: 30px;
  font-weight: 700;
}
```

Tailwind mein similar result utility classes se milta hai:

```tsx
<h1 className="text-3xl font-bold">Heading</h1>
```

### BrowserRouter

BrowserRouter URL change ko React app ke andar handle karta hai. Current Stage 1 mein only setup hai, routes abhi define nahi hue hain.

## 9. Common Mistakes and Solutions

### Missing `root` element

Problem:

`document.getElementById('root')` is `null`.

Solution:

Ensure `index.html` contains:

```html
<div id="root"></div>
```

### Tailwind styles not working

Problem:

Tailwind plugin or CSS import may be missing.

Solution:

1. Keep `tailwindcss` and `@tailwindcss/vite` in dependencies.
2. Add the Tailwind plugin in `vite.config.ts`.
3. Add `@import "tailwindcss";` to `src/index.css`.

### Folder created but file missing

Problem:

Creating a folder alone does not create implementation.

Solution:

Implement and test the feature in the relevant stage, then document it.

### Import path incorrect

Problem:

Wrong relative path or filename.

Solution:

Use the exact case and folder location. Example: `import App from './App.tsx'`.

## 10. Interview Questions and Answers

### Q1: What is React?

React is a JavaScript library used to build reusable component-based user interfaces.

### Q2: What is JSX?

JSX is syntax that looks like HTML and allows developers to describe React UI inside JavaScript or TypeScript files.

### Q3: What is `StrictMode`?

`StrictMode` is a React development wrapper that enables additional checks and warnings. It does not add UI of its own.

### Q4: What is `createRoot`?

`createRoot` creates a React root that can render React components into a specific HTML element.

### Q5: What is Vite?

Vite is a fast development server and build tool for modern frontend applications.

### Q6: What is Tailwind CSS?

Tailwind CSS is a utility-first CSS framework where small utility classes define visual styles.

### Q7: What is React Router DOM?

React Router DOM manages navigation and URL routes in a React single-page application.

### Q8: What is the purpose of `BrowserRouter`?

`BrowserRouter` connects the browser URL to React Router and allows route components to render.

### Q9: Why use TypeScript?

TypeScript provides static checking and clear object/function types, helping catch errors before runtime.

### Q10: What is `npm run dev`?

It runs the script named `dev` from `package.json`. In this project, that script starts Vite's development server.
