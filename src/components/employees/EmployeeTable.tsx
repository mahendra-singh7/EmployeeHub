import type { Employee } from '../../types/employee'
import { ArrowDown, ArrowUp, ArrowUpDown, Upload, Eye, Pencil, Trash2 } from 'lucide-react'

export type EmployeeSortKey = 'name' | 'id' | 'department' | 'designation' | 'status' | 'joiningDate'

interface EmployeeTableProps {
  employees: Employee[]
  totalEmployees: number
  selectedIds: string[]
  page: number
  pageSize: number
  sortKey: EmployeeSortKey
  sortDirection: 'asc' | 'desc'
  onSort: (key: EmployeeSortKey) => void
  onPageChange: (page: number) => void
  onView: (employee: Employee) => void
  onEdit: (employee: Employee) => void
  onDelete: (employee: Employee) => void
  onToggleSelected: (id: string) => void
  onToggleAll: (ids: string[]) => void
  onBulkAction: (action: 'delete' | 'active' | 'inactive') => void
  onExport: () => void
}

function SortIcon({ active, direction }: { active: boolean; direction: 'asc' | 'desc' }) {
  return (
    <span className={`sort-icon ${active ? 'sort-icon-active' : ''}`}>
      {active
        ? direction === 'asc'
          ? <ArrowUp size={12} />
          : <ArrowDown size={12} />
        : <ArrowUpDown size={12} />}
    </span>
  )
}

export default function EmployeeTable({
  employees,
  totalEmployees,
  selectedIds,
  page,
  pageSize,
  sortKey,
  sortDirection,
  onSort,
  onPageChange,
  onView,
  onEdit,
  onDelete,
  onToggleSelected,
  onToggleAll,
  onBulkAction,
  onExport,
}: EmployeeTableProps) {
  const totalPages = Math.max(1, Math.ceil(totalEmployees / pageSize))

  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon" aria-hidden="true">⌕</div>
        <h2>No employees found</h2>
        <p>Try changing your search or filters.</p>
      </div>
    )
  }

  const initials = (name: string) =>
    name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()
  const allVisibleSelected = employees.length > 0 && employees.every((employee) => selectedIds.includes(employee.id))

  return (
    <div className="employee-table-content">
      <div className="employee-table-wrap">
        <table className="employee-table">
          <thead>
            <tr>
              <th className="checkbox-heading">
                <input
                  type="checkbox"
                  checked={allVisibleSelected}
                  onChange={() => onToggleAll(employees.map((employee) => employee.id))}
                  aria-label="Select all visible employees"
                />
              </th>
              <th>
                <button type="button" onClick={() => onSort('name')}>
                  Employee <SortIcon active={sortKey === 'name'} direction={sortDirection} />
                </button>
              </th>
              <th>
                <button type="button" onClick={() => onSort('id')}>
                  Employee ID <SortIcon active={sortKey === 'id'} direction={sortDirection} />
                </button>
              </th>
              <th>
                <button type="button" onClick={() => onSort('department')}>
                  Department <SortIcon active={sortKey === 'department'} direction={sortDirection} />
                </button>
              </th>
              <th>
                <button type="button" onClick={() => onSort('designation')}>
                  Designation <SortIcon active={sortKey === 'designation'} direction={sortDirection} />
                </button>
              </th>
              <th>
                <button type="button" onClick={() => onSort('status')}>
                  Status <SortIcon active={sortKey === 'status'} direction={sortDirection} />
                </button>
              </th>
              <th>
                <button type="button" onClick={() => onSort('joiningDate')}>
                  Joining Date <SortIcon active={sortKey === 'joiningDate'} direction={sortDirection} />
                </button>
              </th>
              <th className="actions-heading">Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(employee.id)}
                    onChange={() => onToggleSelected(employee.id)}
                    aria-label={`Select ${employee.name}`}
                  />
                </td>
                <td>
                  <button type="button" className="employee-cell" onClick={() => onView(employee)}>
                    <span className="employee-avatar">{initials(employee.name)}</span>
                    <span>
                      <strong>{employee.name}</strong>
                      <small>{employee.email}</small>
                    </span>
                  </button>
                </td>
                <td><span className="employee-id">{employee.id}</span></td>
                <td><span className="department-badge">{employee.department}</span></td>
                <td>{employee.designation}</td>
                <td><span className={`status-badge status-${employee.status.toLowerCase().replace(' ', '-')}`}>{employee.status}</span></td>
                <td>{new Date(`${employee.joiningDate}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                <td>
                  <div className="row-actions">
                    <button type="button" className="icon-action tooltip" data-tooltip="View Employee Details" aria-label={`View ${employee.name}`} onClick={() => onView(employee)}><Eye size={15} /></button>
                    <button type="button" className="icon-action tooltip" data-tooltip="Edit Employee" aria-label={`Edit ${employee.name}`} onClick={() => onEdit(employee)}><Pencil size={15} /></button>
                    <button type="button" className="icon-action icon-action-danger tooltip" data-tooltip="Delete Employee" aria-label={`Delete ${employee.name}`} onClick={() => onDelete(employee)}><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="employee-cards">
        {employees.map((employee) => (
          <article className="employee-card" key={employee.id}>
            <button type="button" className="employee-card-header" onClick={() => onView(employee)}>
              <span className="employee-avatar">{initials(employee.name)}</span>
              <span>
                <strong>{employee.name}</strong>
                <small>{employee.email}</small>
              </span>
            </button>
            <dl>
              <div><dt>Employee ID</dt><dd>{employee.id}</dd></div>
              <div><dt>Department</dt><dd>{employee.department}</dd></div>
              <div><dt>Designation</dt><dd>{employee.designation}</dd></div>
              <div><dt>Status</dt><dd><span className={`status-badge status-${employee.status.toLowerCase().replace(' ', '-')}`}>{employee.status}</span></dd></div>
              <div><dt>Joining Date</dt><dd>{new Date(`${employee.joiningDate}T00:00:00`).toLocaleDateString()}</dd></div>
            </dl>
            <div className="employee-card-actions">
              <button type="button" onClick={() => onView(employee)}>View</button>
              <button type="button" onClick={() => onEdit(employee)}>Edit</button>
              <button type="button" className="danger-text" onClick={() => onDelete(employee)}>Delete</button>
            </div>
          </article>
        ))}
      </div>

      <div className="table-footer">
        <p>
          Showing <strong>{((page - 1) * pageSize) + 1}</strong> to{' '}
          <strong>{Math.min(page * pageSize, totalEmployees)}</strong> of{' '}
          <strong>{totalEmployees}</strong> employees
        </p>
        <div className="table-footer-actions">
          <span>{selectedIds.length > 0 ? `${selectedIds.length} selected` : 'Select all'}</span>
          <select
            className="bulk-select"
            aria-label="Bulk actions"
            value=""
            onChange={(event) => {
              const action = event.target.value
              if (action) onBulkAction(action as 'delete' | 'active' | 'inactive')
            }}
          >
            <option value="" disabled>Bulk Actions</option>
            <option value="active">Mark Active</option>
            <option value="inactive">Mark Inactive</option>
            <option value="delete">Delete Selected</option>
          </select>
          <button type="button" className="export-button tooltip" data-tooltip="Export employees as CSV" aria-label="Export employees as CSV" onClick={onExport}>
            <Upload size={15} strokeWidth={2} />
            Export
          </button>
        </div>
        <div className="pagination">
          <button type="button" onClick={() => onPageChange(page - 1)} disabled={page === 1} aria-label="Previous page">‹</button>
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
            <button
              type="button"
              key={pageNumber}
              onClick={() => onPageChange(pageNumber)}
              className={pageNumber === page ? 'pagination-active' : ''}
            >
              {pageNumber}
            </button>
          ))}
          <button type="button" onClick={() => onPageChange(page + 1)} disabled={page === totalPages} aria-label="Next page">›</button>
        </div>
      </div>
    </div>
  )
}
