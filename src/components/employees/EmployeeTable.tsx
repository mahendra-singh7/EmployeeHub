import type { Employee } from '../../types/employee'

interface EmployeeTableProps {
  employees: Employee[]
  onEdit: (employee: Employee) => void
  onDelete: (employee: Employee) => void
}

export default function EmployeeTable({ employees, onEdit, onDelete }: EmployeeTableProps) {
  if (employees.length === 0) {
    return (
      <div className="px-6 py-12 text-center">
        <h2 className="font-semibold text-slate-800">No employees found</h2>
        <p className="mt-2 text-sm text-slate-500">
          Try another search or change the department filter.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50">
          <tr>
            <th className="px-5 py-3 font-semibold text-slate-600">Employee ID</th>
            <th className="px-5 py-3 font-semibold text-slate-600">Name</th>
            <th className="px-5 py-3 font-semibold text-slate-600">Email</th>
            <th className="px-5 py-3 font-semibold text-slate-600">Department</th>
            <th className="px-5 py-3 font-semibold text-slate-600">Designation</th>
            <th className="px-5 py-3 text-right font-semibold text-slate-600">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {employees.map((employee) => (
            <tr key={employee.id} className="transition hover:bg-slate-50">
              <td className="px-5 py-4 font-medium text-slate-500">{employee.id}</td>
              <td className="px-5 py-4 font-semibold text-slate-900">{employee.name}</td>
              <td className="px-5 py-4 text-slate-600">{employee.email}</td>
              <td className="px-5 py-4 text-slate-600">{employee.department}</td>
              <td className="px-5 py-4 text-slate-600">{employee.designation}</td>
              <td className="px-5 py-4">
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(employee)}
                    className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(employee)}
                    className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
