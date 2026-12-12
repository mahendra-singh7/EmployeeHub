import EmployeeForm, {
  type EmployeeFormValues,
} from '../components/employees/EmployeeForm'
import type { Employee } from '../types/employee'

interface AddEmployeeProps {
  employees: Employee[]
  onAdd: (employee: EmployeeFormValues) => void
  onCancel: () => void
}

export default function AddEmployee({
  employees,
  onAdd,
  onCancel,
}: AddEmployeeProps) {
  return (
    <section className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Add Employee</h1>
        <p className="mt-2 text-sm text-slate-500">
          Enter employee details to add a new record.
        </p>
      </div>
      <EmployeeForm
        employees={employees}
        submitLabel="Save Employee"
        onSubmit={onAdd}
        onCancel={onCancel}
      />
    </section>
  )
}
