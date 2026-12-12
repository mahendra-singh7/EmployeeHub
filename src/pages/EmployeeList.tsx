import { useMemo, useState } from 'react'
import PageHeader from '../components/common/PageHeader'
import EmployeeTable from '../components/employees/EmployeeTable'
import { employees } from '../data/employees'
import type { Employee } from '../types/employee'
import type { EmployeeFormValues } from '../components/employees/EmployeeForm'
import AddEmployee from './AddEmployee'
import EditEmployee from './EditEmployee'

export default function EmployeeList() {
  const [employeeList, setEmployeeList] = useState<Employee[]>(employees)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingEmployeeId, setEditingEmployeeId] = useState('')
  const [notice, setNotice] = useState('')
  const [search, setSearch] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('')
  const [deletingEmployee, setDeletingEmployee] = useState<Employee | null>(null)

  const departments = useMemo(
    () => Array.from(
      new Set(employeeList.map((employee) => employee.department)),
    ).sort(),
    [employeeList],
  )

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

  function handleEditEmployee(employee: Employee) {
    setNotice('')
    setEditingEmployeeId(employee.id)
  }

  function handleUpdateEmployee(updatedEmployee: Employee) {
    setEmployeeList((current) =>
      current.map((employee) =>
        employee.id === updatedEmployee.id ? updatedEmployee : employee,
      ),
    )
    setEditingEmployeeId('')
    setNotice(`${updatedEmployee.name} was updated successfully.`)
  }

  function handleDeleteEmployee(employee: Employee) {
    setDeletingEmployee(employee)
  }

  function confirmDeleteEmployee() {
    if (!deletingEmployee) {
      return
    }

    setEmployeeList((current) =>
      current.filter((currentEmployee) => currentEmployee.id !== deletingEmployee.id),
    )
    setNotice(`${deletingEmployee.name} was deleted successfully.`)
    setDeletingEmployee(null)
  }

  const editingEmployee = employeeList.find(
    (employee) => employee.id === editingEmployeeId,
  )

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

  if (showAddForm) {
    return (
      <AddEmployee
        employees={employeeList}
        onAdd={handleAddEmployee}
        onCancel={() => setShowAddForm(false)}
      />
    )
  }

  return (
    <>
      <section>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <PageHeader
          title="Employees"
          description="Manage employee records and team information."
        />
        <button
          type="button"
          onClick={() => {
            setNotice('')
            setShowAddForm(true)
          }}
          className="h-10 rounded-lg bg-indigo-600 px-4 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Add Employee
        </button>
      </div>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-500">
          Showing <strong className="text-slate-800">{filteredEmployees.length}</strong> of{' '}
          <strong className="text-slate-800">{employeeList.length}</strong> employees
        </p>

        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search employees..."
            aria-label="Search employees"
            className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:w-56"
          />
          <select
            value={departmentFilter}
            onChange={(event) => setDepartmentFilter(event.target.value)}
            aria-label="Filter by department"
            className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:w-48"
          >
            <option value="">All departments</option>
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
          {(search || departmentFilter) && (
            <button
              type="button"
              onClick={() => {
                setSearch('')
                setDepartmentFilter('')
              }}
              className="h-10 rounded-lg border border-slate-300 px-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {notice && (
        <div role="status" className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
          {notice}
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <EmployeeTable
          employees={filteredEmployees}
          onEdit={handleEditEmployee}
          onDelete={handleDeleteEmployee}
        />
      </div>
      </section>

      {deletingEmployee && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4 backdrop-blur-[1px]"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setDeletingEmployee(null)
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-dialog-title"
            aria-describedby="delete-dialog-description"
            className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-red-100 text-red-600">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-5 w-5"
              >
                <path d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14M10 10v6M14 10v6" />
              </svg>
            </div>

            <h2 id="delete-dialog-title" className="text-lg font-bold text-slate-900">
              Delete employee
            </h2>
            <p id="delete-dialog-description" className="mt-2 text-sm leading-6 text-slate-600">
              Are you sure you want to delete <strong className="text-slate-900">{deletingEmployee.name}</strong>?
              This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                autoFocus
                onClick={() => setDeletingEmployee(null)}
                className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteEmployee}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Delete Employee
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
