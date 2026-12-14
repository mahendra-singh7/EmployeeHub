import { useEffect, useMemo, useState } from 'react'
import EmployeeTable, { type EmployeeSortKey } from '../components/employees/EmployeeTable'
import type { Employee } from '../types/employee'
import type { EmployeeFormValues } from '../components/employees/EmployeeForm'
import { employees as initialEmployees } from '../data/employees'
import { CalendarDays, Plus, RotateCcw, UsersRound } from 'lucide-react'
import AddEmployee from './AddEmployee'
import EditEmployee from './EditEmployee'

interface EmployeeListProps {
  globalSearch: string
  onGlobalSearchChange: (value: string) => void
}

export default function EmployeeList({ globalSearch, onGlobalSearchChange }: EmployeeListProps) {
  const [employeeList, setEmployeeList] = useState<Employee[]>(() => {
    const saved = localStorage.getItem('employeehub-employees')
    if (!saved) return initialEmployees
    try {
      return JSON.parse(saved) as Employee[]
    } catch {
      return initialEmployees
    }
  })
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingEmployeeId, setEditingEmployeeId] = useState('')
  const [viewingEmployee, setViewingEmployee] = useState<Employee | null>(null)
  const [deletingEmployee, setDeletingEmployee] = useState<Employee | null>(null)
  const [toast, setToast] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('')
  const [designationFilter, setDesignationFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [sortKey, setSortKey] = useState<EmployeeSortKey>('name')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')
  const [page, setPage] = useState(1)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [pageSize, setPageSize] = useState(() => {
    if (typeof window === 'undefined') return 5
    const availableHeight = window.innerHeight - 380
    return Math.max(3, Math.min(10, Math.floor(availableHeight / 72)))
  })
  const departmentsFromStorage = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('employeehub-departments') || '[]') as string[]
    } catch {
      return []
    }
  }, [])
  const designationsFromStorage = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('employeehub-designations') || '[]') as string[]
    } catch {
      return []
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('employeehub-employees', JSON.stringify(employeeList))
  }, [employeeList])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 3000)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    const shouldLockScroll = showAddForm
      || Boolean(viewingEmployee)
      || Boolean(deletingEmployee)

    document.body.style.overflow = shouldLockScroll ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [showAddForm, viewingEmployee, deletingEmployee])

  useEffect(() => {
    function updatePageSize() {
      const availableHeight = window.innerHeight - 380
      setPageSize(Math.max(3, Math.min(10, Math.floor(availableHeight / 72))))
      setPage(1)
    }

    window.addEventListener('resize', updatePageSize)
    return () => window.removeEventListener('resize', updatePageSize)
  }, [])

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return

      if (deletingEmployee) {
        setDeletingEmployee(null)
      } else if (viewingEmployee) {
        setViewingEmployee(null)
      } else if (showAddForm) {
        setShowAddForm(false)
      } else if (editingEmployeeId) {
        setEditingEmployeeId('')
      } else {
        return
      }

      event.preventDefault()
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [deletingEmployee, viewingEmployee, showAddForm, editingEmployeeId])

  const departments = useMemo(
    () => Array.from(new Set([
      ...departmentsFromStorage,
      ...employeeList.map((employee) => employee.department),
    ])).sort(),
    [departmentsFromStorage, employeeList],
  )
  const designations = useMemo(
    () => Array.from(new Set([
      ...designationsFromStorage,
      ...employeeList.map((employee) => employee.designation),
    ])).sort(),
    [designationsFromStorage, employeeList],
  )

  const filteredEmployees = useMemo(() => {
    const normalizedSearch = globalSearch.trim().toLowerCase()
    const filtered = employeeList.filter((employee) => {
      const matchesSearch = !normalizedSearch
        || [
          employee.id,
          employee.name,
          employee.email,
          employee.phone,
          employee.department,
          employee.designation,
          employee.status,
          employee.joiningDate,
        ]
          .some((value) => value.toLowerCase().includes(normalizedSearch))
      const matchesDepartment = !departmentFilter || employee.department === departmentFilter
      const matchesDesignation = !designationFilter || employee.designation === designationFilter
      const matchesStatus = !statusFilter || employee.status === statusFilter
      return matchesSearch && matchesDepartment && matchesDesignation && matchesStatus
    })

    return [...filtered].sort((first, second) => {
      const firstValue = sortKey === 'id'
        ? first.id
        : sortKey === 'joiningDate'
          ? first.joiningDate
          : first[sortKey]
      const secondValue = sortKey === 'id'
        ? second.id
        : sortKey === 'joiningDate'
          ? second.joiningDate
          : second[sortKey]
      const comparison = String(firstValue).localeCompare(String(secondValue), undefined, { numeric: true })
      return sortDirection === 'asc' ? comparison : -comparison
    })
  }, [employeeList, globalSearch, departmentFilter, designationFilter, statusFilter, sortKey, sortDirection])

  const totalPages = Math.max(1, Math.ceil(filteredEmployees.length / pageSize))
  const effectivePage = Math.min(page, totalPages)
  const paginatedEmployees = filteredEmployees.slice((effectivePage - 1) * pageSize, effectivePage * pageSize)
  const activeCount = employeeList.filter((employee) => employee.status === 'Active').length
  const onLeaveCount = employeeList.filter((employee) => employee.status === 'On Leave').length

  function handleSort(key: EmployeeSortKey) {
    if (sortKey === key) {
      setSortDirection((current) => current === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDirection('asc')
    }
  }

  function handleAddEmployee(values: EmployeeFormValues) {
    const highestId = employeeList.reduce((highest, employee) => {
      const number = Number(employee.id.replace(/\D/g, ''))
      return Number.isNaN(number) ? highest : Math.max(highest, number)
    }, 1000)
    const newEmployee: Employee = { id: `EMP-${highestId + 1}`, ...values }
    setEmployeeList((current) => [newEmployee, ...current])
    onGlobalSearchChange('')
    setDepartmentFilter('')
    setDesignationFilter('')
    setStatusFilter('')
    setSortKey('id')
    setSortDirection('desc')
    setPage(1)
    setShowAddForm(false)
    setToast(`${newEmployee.name} was added successfully.`)
  }

  function handleUpdateEmployee(updatedEmployee: Employee) {
    setEmployeeList((current) =>
      current.map((employee) => employee.id === updatedEmployee.id ? updatedEmployee : employee),
    )
    setEditingEmployeeId('')
    setToast(`${updatedEmployee.name} was updated successfully.`)
  }

  function confirmDeleteEmployee() {
    if (!deletingEmployee) return
    setEmployeeList((current) => current.filter((employee) => employee.id !== deletingEmployee.id))
    setToast(`${deletingEmployee.name} was deleted successfully.`)
    setDeletingEmployee(null)
  }

  function resetFilters() {
    onGlobalSearchChange('')
    setDepartmentFilter('')
    setDesignationFilter('')
    setStatusFilter('')
    setSortKey('name')
    setSortDirection('asc')
    setPage(1)
  }

  function toggleSelected(id: string) {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((selectedId) => selectedId !== id) : [...current, id],
    )
  }

  function toggleAllVisible(ids: string[]) {
    const allSelected = ids.length > 0 && ids.every((id) => selectedIds.includes(id))
    setSelectedIds((current) =>
      allSelected
        ? current.filter((id) => !ids.includes(id))
        : Array.from(new Set([...current, ...ids])),
    )
  }

  function handleBulkAction(action: 'delete' | 'active' | 'inactive') {
    if (selectedIds.length === 0) {
      setToast('Select at least one employee first.')
      return
    }
    if (action === 'delete') {
      setEmployeeList((current) => current.filter((employee) => !selectedIds.includes(employee.id)))
      setToast(`${selectedIds.length} employee(s) deleted successfully.`)
    } else {
      const status = action === 'active' ? 'Active' : 'Inactive'
      setEmployeeList((current) => current.map((employee) =>
        selectedIds.includes(employee.id) ? { ...employee, status } : employee,
      ))
      setToast(`${selectedIds.length} employee(s) marked ${status}.`)
    }
    setSelectedIds([])
  }

  function exportEmployees() {
    const rows = filteredEmployees
    const csvRows = [
      ['Employee ID', 'Name', 'Email', 'Department', 'Designation', 'Status', 'Joining Date'],
      ...rows.map((employee) => [
        employee.id,
        employee.name,
        employee.email,
        employee.department,
        employee.designation,
        employee.status,
        employee.joiningDate,
      ]),
    ]
    const csv = csvRows.map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'employees.csv'
    link.click()
    URL.revokeObjectURL(url)
    setToast('Employee export downloaded.')
  }

  const editingEmployee = employeeList.find((employee) => employee.id === editingEmployeeId)

  if (editingEmployee) {
    return (
      <EditEmployee
        employee={editingEmployee}
        employees={employeeList}
        departments={departmentsFromStorage}
        designations={designationsFromStorage}
        onUpdate={handleUpdateEmployee}
        onCancel={() => setEditingEmployeeId('')}
      />
    )
  }

  return (
    <>
      <section className="management-page employee-management-page">
        <div className="page-heading">
          <div>
            <h1>Employee Management</h1>
            <p>Manage your team members efficiently.</p>
          </div>
          <button type="button" className="primary-button" onClick={() => setShowAddForm(true)}>
            <Plus size={16} aria-hidden="true" /> Add Employee
          </button>
        </div>

        <div className="summary-grid">
          <button type="button" className="stat-card" onClick={() => resetFilters()}>
            <span className="stat-icon stat-icon-purple" aria-hidden="true"><UsersRound size={18} /></span>
            <span className="stat-copy">
              <span>Total Employees</span>
              <strong>{employeeList.length}</strong>
              <small>Registered employees</small>
            </span>
            <span className="mini-chart mini-chart-purple" aria-hidden="true"><i /><i /><i /><i /><i /></span>
          </button>
          <button type="button" className="stat-card" onClick={() => { setDepartmentFilter(''); setDesignationFilter(''); setStatusFilter('Active'); setPage(1) }}>
            <span className="stat-icon stat-icon-green" aria-hidden="true">✓</span>
            <span className="stat-copy">
              <span>Active Employees</span>
              <strong>{activeCount}</strong>
              <small>Currently working</small>
            </span>
            <span className="mini-chart mini-chart-green" aria-hidden="true"><i /><i /><i /><i /><i /></span>
          </button>
          <button type="button" className="stat-card" onClick={() => { setDepartmentFilter(''); setDesignationFilter(''); setStatusFilter('On Leave'); setPage(1) }}>
            <span className="stat-icon stat-icon-orange" aria-hidden="true"><CalendarDays size={18} /></span>
            <span className="stat-copy">
              <span>On Leave</span>
              <strong>{onLeaveCount}</strong>
              <small>Currently on leave</small>
            </span>
            <span className="mini-chart mini-chart-orange" aria-hidden="true"><i /><i /><i /><i /><i /></span>
          </button>
        </div>

        <div className="filter-card">
          <div className="filter-grid">
            <label>
              <span>Department</span>
              <select value={departmentFilter} onChange={(event) => {
                setDepartmentFilter(event.target.value)
                setPage(1)
              }}>
                <option value="">All departments</option>
                {departments.map((department) => <option key={department}>{department}</option>)}
              </select>
            </label>
            <label>
              <span>Designation</span>
              <select value={designationFilter} onChange={(event) => {
                setDesignationFilter(event.target.value)
                setPage(1)
              }}>
                <option value="">All designations</option>
                {designations.map((designation) => <option key={designation}>{designation}</option>)}
              </select>
            </label>
            <label>
              <span>Status</span>
              <select value={statusFilter} onChange={(event) => {
                setStatusFilter(event.target.value)
                setPage(1)
              }}>
                <option value="">All statuses</option>
                <option>Active</option>
                <option>Inactive</option>
                <option>On Leave</option>
              </select>
            </label>
            <button type="button" className="reset-button" onClick={resetFilters}><RotateCcw size={15} /> Reset</button>
          </div>
          {(departmentFilter || designationFilter || statusFilter) && (
            <div className="filter-chips">
              {departmentFilter && (
                <button type="button" onClick={() => setDepartmentFilter('')}>{departmentFilter} <span>×</span></button>
              )}
              {designationFilter && (
                <button type="button" onClick={() => setDesignationFilter('')}>{designationFilter} <span>×</span></button>
              )}
              {statusFilter && (
                <button type="button" onClick={() => setStatusFilter('')}>{statusFilter} <span>×</span></button>
              )}
              <button type="button" className="clear-all" onClick={resetFilters}>Clear all</button>
              <p>Showing {filteredEmployees.length} of {employeeList.length} employees</p>
            </div>
          )}
        </div>

        <div className="table-card">
          <EmployeeTable
            employees={paginatedEmployees}
            totalEmployees={filteredEmployees.length}
            page={effectivePage}
            pageSize={pageSize}
            sortKey={sortKey}
            sortDirection={sortDirection}
            onSort={handleSort}
            onPageChange={setPage}
            onView={setViewingEmployee}
            onEdit={(employee) => setEditingEmployeeId(employee.id)}
            onDelete={setDeletingEmployee}
            selectedIds={selectedIds}
            onToggleSelected={toggleSelected}
            onToggleAll={toggleAllVisible}
            onBulkAction={handleBulkAction}
            onExport={exportEmployees}
          />
        </div>
      </section>

      {showAddForm && (
        <div className="modal-overlay drawer-overlay" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setShowAddForm(false)}>
          <div className="employee-drawer" role="dialog" aria-modal="true" aria-labelledby="add-employee-title">
            <div className="drawer-header">
              <div>
                <h2 id="add-employee-title">Add Employee</h2>
                <p>Enter employee details to add a new record.</p>
              </div>
              <button type="button" onClick={() => setShowAddForm(false)} aria-label="Close">×</button>
            </div>
            <AddEmployee
              employees={employeeList}
              departments={departmentsFromStorage}
              designations={designationsFromStorage}
              onAdd={handleAddEmployee}
              onCancel={() => setShowAddForm(false)}
            />
          </div>
        </div>
      )}

      {viewingEmployee && (
        <div className="modal-overlay" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setViewingEmployee(null)}>
          <div className="modal-card details-modal" role="dialog" aria-modal="true" aria-labelledby="view-title">
            <div className="modal-header">
              <h2 id="view-title">Employee Details</h2>
              <button type="button" onClick={() => setViewingEmployee(null)} aria-label="Close">×</button>
            </div>
            <div className="profile-summary">
              <span className="profile-large-avatar">
                {viewingEmployee.name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()}
              </span>
              <div>
                <h3>{viewingEmployee.name}</h3>
                <p>{viewingEmployee.designation}</p>
              </div>
            </div>
            <dl className="details-grid">
              <div><dt>Employee ID</dt><dd>{viewingEmployee.id}</dd></div>
              <div><dt>Email</dt><dd>{viewingEmployee.email}</dd></div>
              <div><dt>Phone</dt><dd>{viewingEmployee.phone || 'Not provided'}</dd></div>
              <div><dt>Department</dt><dd>{viewingEmployee.department}</dd></div>
              <div><dt>Designation</dt><dd>{viewingEmployee.designation}</dd></div>
              <div><dt>Status</dt><dd><span className={`status-badge status-${viewingEmployee.status.toLowerCase().replace(' ', '-')}`}>{viewingEmployee.status}</span></dd></div>
              <div><dt>Joining Date</dt><dd>{new Date(`${viewingEmployee.joiningDate}T00:00:00`).toLocaleDateString()}</dd></div>
            </dl>
            <div className="modal-actions">
              <button type="button" className="secondary-button" onClick={() => setViewingEmployee(null)}>Close</button>
              <button type="button" className="primary-button" onClick={() => {
                setEditingEmployeeId(viewingEmployee.id)
                setViewingEmployee(null)
              }}>Edit Employee</button>
            </div>
          </div>
        </div>
      )}

      {deletingEmployee && (
        <div className="modal-overlay" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setDeletingEmployee(null)}>
          <div className="modal-card delete-modal" role="dialog" aria-modal="true" aria-labelledby="delete-title">
            <div className="delete-icon" aria-hidden="true">⌫</div>
            <h2 id="delete-title">Delete employee</h2>
            <p>Are you sure you want to delete <strong>{deletingEmployee.name}</strong>? This action cannot be undone.</p>
            <div className="modal-actions">
              <button type="button" className="secondary-button" autoFocus onClick={() => setDeletingEmployee(null)}>Cancel</button>
              <button type="button" className="danger-button" onClick={confirmDeleteEmployee}>Delete Employee</button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast" role="status"><span>✓</span>{toast}</div>}
    </>
  )
}
