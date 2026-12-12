import EmployeeForm, {
  type EmployeeFormValues,
} from '../components/employees/EmployeeForm'
import type { Employee } from '../types/employee'

interface AddEmployeeProps {
  employees: Employee[]
  onAdd: (employee: EmployeeFormValues) => void
  onCancel: () => void
  departments?: string[]
  designations?: string[]
}

export default function AddEmployee({
  employees,
  onAdd,
  onCancel,
  departments,
  designations,
}: AddEmployeeProps) {
  return (
    <section>
      <EmployeeForm
        employees={employees}
        departments={departments}
        designations={designations}
        submitLabel="Save Employee"
        onSubmit={onAdd}
        onCancel={onCancel}
      />
    </section>
  )
}
