# EmployeeHub - Complete Project Documentation

## 1. Project Overview

EmployeeHub ek client-side employee management application hai. User browser me employee records ke saath:

- employee create, read, update aur delete kar sakta hai
- department aur designation manage kar sakta hai
- records search, filter, sort aur paginate kar sakta hai
- selected employees par bulk actions use kar sakta hai
- filtered data CSV me download kar sakta hai
- theme aur font size customize kar sakta hai

Project ka backend/API nahi hai. Saara data browser ke `localStorage` me JSON ke format me save hota hai. Isliye refresh ke baad data browser me re-load hota hai, lekin code data browser ke backend/server me sync nahi hota.

## 2. Technology and Dependency Role

| Technology | Project me role |
|---|---|
| React 19 | UI components, state, JSX rendering aur event handling |
| React DOM 19 | React component ko real browser DOM me mount karta hai |
| TypeScript | `Employee`, props aur state ke data types define karta hai |
| Vite | development server, module bundling aur production build |
| `@vitejs/plugin-react` | JSX/TSX aur React Fast Refresh support |
| Tailwind CSS | form-cancel/submit buttons jaise utility classes provide karta hai |
| Custom CSS | poora layout, theme, modals, table/cards aur responsive design |
| Lucide React | sidebar, search, theme, CRUD aur table icons |
| ESLint | JavaScript/TypeScript code quality aur React Hooks rules |

## 3. Step-by-Step Application Start Flow

### Step 1: HTML mount point

`index.html` me document ke body me:

```html
<div id="root"></div>
<script type="module" src="/src/main.tsx"></script>
```

`root` wo browser element hai jahan React poora application paint karega.

### Step 2: JavaScript entry

`src/main.tsx` ye kaam karta hai:

1. React ke `StrictMode` ko import karta hai.
2. `react-dom/client` se `createRoot()` import karta hai.
3. Global stylesheet `index.css` load karta hai.
4. `App` component import karta hai.
5. `createRoot(document.getElementById('root')!)` se React root create karta hai.
6. `App` ko `<StrictMode>` ke andar render karta hai.

`StrictMode` development me kuch effects aur initialization ko extra check karne ke liye run kar sakta hai. Isse production behavior badalta nahi.

### Step 3: Application layout

`src/App.tsx` root UI aur cross-page shell render karta hai:

- desktop/mobile sidebar
- top navigation bar
- global search
- theme switch
- font-size select
- active page content
- department/designation modal flows

## 4. React Concepts Used in This Project

### 4.1 Components

UI ko reusable/self-contained components me divide kiya gaya hai:

- `App` - application shell aur main navigation
- `EmployeeList` - employee state aur CRUD orchestration
- `AddEmployee` - add drawer ka form wrapper
- `EditEmployee` - edit page aur existing values ka wrapper
- `EmployeeForm` - shared add/edit form
- `EmployeeTable` - desktop/mobile table presentation
- `ManagementList` - department/designation list

### 4.2 JSX

`.tsx` files UI ko JSX syntax me return karti hain. Example:

```tsx
<button onClick={() => setShowAddForm(true)}>Add Employee</button>
```

Ye DOM element create karta hai aur React state ke change par UI re-render hoti hai.

### 4.3 Props

Parent child ko data aur callbacks props se deta hai.

Example:

```tsx
<EmployeeTable
  employees={paginatedEmployees}
  onEdit={(employee) => setEditingEmployeeId(employee.id)}
/>
```

`EmployeeTable` apne props ko display aur callbacks ke liye use karta hai. Is project me parent aur child component ke beech koi direct router nahi; props aur lift-up state use hota hai.

### 4.4 `useState`

State mutable UI values ko represent karti hai.

`App.tsx` me theme, font size, sidebar, mobile menu, active nav, search aur department/designation modal states hain.

`EmployeeList.tsx` me employee list, add/edit/view/delete dialog state, filters, sorting, pagination, page size, bulk selection aur toast state hain.

`EmployeeForm.tsx` me current form values aur validation error state hoti hain.

Lazy state initialization syntax jaise:

```tsx
useState(() => localStorage.getItem('key') === 'dark')
```

sirf first render me localStorage se initial value nikalti hai.

### 4.5 `useEffect`

Side effects aur external systems ko React state ke saath synchronize karta hai.

App me:

- theme value ko `document.documentElement.dataset.theme` aur localStorage me sync karta hai
- font size ko `data-font-size` aur localStorage me sync karta hai
- sidebar state aur department/designation arrays localStorage me save karta hai
- `Ctrl/Cmd + K` shortcut add aur cleanup karta hai

EmployeeList me:

- employee array ko localStorage me save karta hai
- toast ko 3 seconds baad clear karta hai
- window resize par page size update karta hai
- Escape key par open dialog/drawer close karta hai

Har effect ka cleanup function listeners aur timers ko remove karta hai, taaki stale listener na bane.

### 4.6 `useMemo`

Expensive derived values ko dependencies change hone tak cache karta hai.

App me:

- department search results
- designation search results

EmployeeList me:

- department/designation dropdown values
- filtered aur sorted employee array

Har employee change/search/filter/sort par memo recompute hota hai.

### 4.7 Conditional Rendering

Project React Router use nahi karta. `App` `activeNav` state ke according ek page render karta hai:

- `employees` -> `EmployeeList`
- `departments` -> department management UI
- `designations` -> designation management UI
- `settings` -> settings
- `help` -> help

Modals aur toasts bhi boolean/object state ke basis par conditionally render hote hain.

### 4.8 Lists and Keys

`departments.map()`, `designations.map()`, employee rows/cards aur pagination buttons arrays ko JSX elements me map karte hain. Har repeated item par stable `key` diya gaya hai, jisse React item identity track kar sake.

### 4.9 Controlled Inputs

Search, form fields, dropdown aur checkboxes controlled hain. JSX `value`/`checked` React state se read hota hai aur `onChange` state update karta hai.

### 4.10 Event Handling

`onClick`, `onChange`, `onSubmit`, `onMouseDown` aur `keydown` events actions trigger karte hain. Form submit me browser default reload `event.preventDefault()` se roka jaata hai.

### 4.11 TypeScript

`src/types/employee.ts` me `Employee` interface and union status type define hain:

```ts
status: 'Active' | 'Inactive' | 'On Leave'
```

`EmployeeFormValues` me `id` ke baad Omit type use hota hai. Isse add form me employee ID required nahi hoti, lekin parent add operation generate karta hai.

## 5. Data Model

### Employee

```ts
interface Employee {
  id: string
  name: string
  email: string
  phone: string
  department: string
  designation: string
  joiningDate: string
  status: 'Active' | 'Inactive' | 'On Leave'
}
```

Employee ID format `EMP-1001`, `EMP-1002` etc. hota hai. Add operation existing numeric IDs me sabse bada number nikal kar next ID generate karta hai.

Initial record `src/data/employees.ts` se milta hai. Employee changes ke baad browser me saved array seed data ko overwrite kar deta hai.

## 6. Folder and File Responsibilities

### `src/main.tsx`

- React application bootstraps karta hai
- global CSS load karta hai
- `App` ko root DOM element me mount karta hai

### `src/App.tsx`

- theme, font size aur sidebar preferences load/save karta hai
- active navigation state manage karta hai
- responsive sidebar aur top navbar render karta hai
- department/designation CRUD aur modal UI run karta hai
- settings aur help pages render karta hai
- employee section me `EmployeeList` mount karta hai

### `src/pages/EmployeeList.tsx`

Employee section ka main state owner hai:

- employees load/save
- global/local filters
- sorting
- pagination
- add/view/edit/delete flows
- bulk selection/actions
- active/on-leave totals
- CSV export
- toast notifications

### `src/pages/AddEmployee.tsx`

`EmployeeForm` ko add-mode props pass karta hai aur successful submit par `onAdd` callback execute karta hai.

### `src/pages/EditEmployee.tsx`

Selected employee ka existing values `initialValues` me convert karta hai, aur shared form se updated employee object banakar parent ko return karta hai.

### `src/components/employees/EmployeeForm.tsx`

Shared add/edit form hai:

- controlled form fields
- required-field validation
- email format
- phone format
- future joining-date restriction
- duplicate email restriction
- department/designation dropdown
- status dropdown
- cancel aur submit actions

### `src/components/employees/EmployeeTable.tsx`

- desktop table aur mobile cards render karta hai
- sortable column headers
- employee avatar initials
- status badges
- view/edit/delete row actions
- visible-row checkboxes
- bulk action dropdown
- CSV export button
- pagination controls
- empty state

### `src/data/employees.ts`

First load par use hone wala initial employee record aur fallback seed array.

### `src/index.css`

- Tailwind import
- CSS variables
- light/dark theme variables
- font-size variables
- sidebar/topbar/content styling
- table, cards, modals, drawers aur forms
- desktop/tablet/mobile media queries

## 7. Navigation and Page Flow

Application me real URL routing nahi hai. Sidebar button `activeNav` state change karta hai aur same page shell ke andar content swap hota hai.

Available sections:

1. Employee Management
2. Departments
3. Designations
4. Settings
5. Help & Support

Global search top bar par employee, department ya designation section ke according available hai.

Desktop par sidebar chevron collapse/expand karta hai. Small screen par menu icon side drawer open karta hai aur navigation click par drawer close hota hai.

## 8. Employee CRUD Flow

### Add

1. `Add Employee` button `showAddForm = true` karta hai.
2. Right-side drawer aur `AddEmployee` form render hota hai.
3. `EmployeeForm` controlled fields aur validation handle karta hai.
4. Valid submit par `onAdd(values)` `EmployeeList` ko call karta hai.
5. `EmployeeList` next ID generate karta hai.
6. Naya employee array ke start me add hota hai.
7. Filters/search clear, sort by ID descending aur page 1 set hoti hai.
8. `employeehub-employees` effect ke through localStorage me save hota hai.
9. Success toast show hota hai.

### View

1. Employee name ya eye button `viewingEmployee` state set karta hai.
2. Details modal employee ke saath render hota hai.
3. Modal se direct Edit Employee bhi possible hai.

### Edit

1. Table action ya details modal `editingEmployeeId` set karta hai.
2. `employeeList.find()` selected employee return karta hai.
3. `EditEmployee` existing values ko form me preload karta hai.
4. Form duplicate email aur other validations re-run karta hai.
5. Update par original employee ka object ID-preserving merge hota hai.
6. Success toast aur employee list update hota hai.

### Delete

1. Delete action `deletingEmployee` set karta hai.
2. Confirmation modal name ke saath render hota hai.
3. Confirm par employee ID ke through array filter hota hai.
4. localStorage effect naya state save karta hai.

## 9. Search, Filter, Sort and Pagination

### Search

`EmployeeList` global search ke text ko lowercase me normalize karta hai aur:

- ID
- name
- email
- phone
- department
- designation
- status
- joining date

me substring match check karta hai.

`Ctrl + K` ya `Cmd + K` global search input par focus karta hai.

### Department/Designation/Status Filters

Dropdown independent filter states use karte hain. Employee matches tabhi rahta hai jab search aur saare active filters satisfy hon.

### Sort

`EmployeeSortKey` name, ID, department, designation, status aur joining date support karta hai.

Same column dobara click karne par direction reverse hoti hai. Naya column click karne par ascending se start hota hai.

### Pagination

Page size window height ke according 3 se 10 rows ke beech responsive calculation se set hota hai. Window resize par page size update aur page 1 reset hoti hai.

Filtered employee count se total pages calculate hoti hain. Pagination controls aur table footer current range aur total count show karte hain.

### Bulk Actions

Employee IDs selected set me collect hote hain:

- mark active
- mark inactive
- delete selected

Action ke baad selection clear ho jati hai.

### CSV Export

Current filtered employee array ko CSV rows me convert karta hai. Double quotes escape kiye jaate hain aur browser Blob/download link se `employees.csv` download hoti hai.

## 10. Department and Designation Flow

Department aur designation data:

- saved localStorage se initialize
- absent/invalid data par default arrays se fallback
- view/edit/delete modal se manage
- duplicate case-insensitive names reject
- empty name reject
- department/designation list me show

Saved key:

- `employeehub-departments`
- `employeehub-designations`

Employee add/edit dropdowns localStorage values aur existing employee values ka union use karte hain. Isliye department/designation delete karne ke baad bhi existing employee value dropdown me preserve ho sakti hai.

## 11. Settings and Preferences

### Theme

Light/dark state `employeehub-theme` me save hoti hai. Effect root `<html>` element par `data-theme="light|dark"` set karta hai. CSS data attribute ke based theme variables override karti hai.

### Font Size

Small/medium/large state `employeehub-font-size` me save hoti hai. Root par `data-font-size` set hota hai aur CSS `--font-scale`, base aur table font variables update karti hai.

### Sidebar

Desktop collapse state `employeehub-sidebar-collapsed` me save hoti hai. Mobile menu state local/tab-only state hai aur localStorage me persist nahi hoti.

## 12. localStorage Keys

| Key | Data |
|---|---|
| `employeehub-employees` | Employee array |
| `employeehub-departments` | Department name array |
| `employeehub-designations` | Designation name array |
| `employeehub-theme` | `light` ya `dark` |
| `employeehub-font-size` | `small`, `medium` ya `large` |
| `employeehub-sidebar-collapsed` | sidebar collapsed boolean |

Important: localStorage browser ke console se corrupt ho sakta hai. Employee aur department/designation loaders JSON parse errors par fallback/default data use karte hain.

## 13. Styling and Responsive Behavior

`src/index.css` CSS variables se theme aur typography control karta hai:

- `--bg`, `--surface`, `--border`
- `--text`, `--text-muted`
- `--primary`, `--primary-soft`
- `--danger`, `--danger-soft`
- `--base-font-size`, `--table-font-size`

Responsive behavior:

- desktop: fixed left sidebar aur table
- tablet: some table columns hidden
- mobile: sidebar drawer, top search limited width, employee table cards, stacked filters/forms

## 14. Build Setup

`vite.config.ts` me:

- `@vitejs/plugin-react`
- `@tailwindcss/vite`

plugins configured hain.

`tsconfig.app.json` me:

- strict bundler-friendly TypeScript settings
- no emit
- `react-jsx`
- browser/DOM/Vite types
- unused local/parameter checks

`package.json` scripts:

- `npm run dev` - Vite development server
- `npm run build` - TypeScript project build + Vite production build
- `npm run lint` - ESLint
- `npm run preview` - production build preview

## 15. Typical User Journey

1. Browser me EmployeeHub load hota hai.
2. `main.tsx` React root mount karta hai.
3. `App` saved theme/font/sidebar/search preferences initialize karta hai.
4. Default active section Employee Management hota hai.
5. `EmployeeList` saved employees ya seed employee load karta hai.
6. Summary cards, filters aur table render hoti hai.
7. User search/filter/sort/pagination/bulk/export/add/edit/delete actions use karta hai.
8. State change par UI re-render hoti hai.
9. `useEffect` relevant data/preferences localStorage me persist karta hai.
10. Reload par state saved browser data se initialize hota hai.
