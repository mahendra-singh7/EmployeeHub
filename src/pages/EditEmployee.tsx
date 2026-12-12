import EmployeeForm, {
  type EmployeeFormValues,
} from '../components/employees/EmployeeForm'
import type { Employee } from '../types/employee'

interface EditEmployeeProps {
  employee: Employee
  employees: Employee[]
  onUpdate: (employee: Employee) => void
  onCancel: () => void
}

export default function EditEmployee({
  employee,
  employees,
  onUpdate,
  onCancel,
}: EditEmployeeProps) {
  const initialValues: EmployeeFormValues = {
    name: employee.name,
    email: employee.email,
    phone: employee.phone,
    department: employee.department,
    designation: employee.designation,
    joiningDate: employee.joiningDate,
  }

  function handleUpdate(values: EmployeeFormValues) {
    onUpdate({
      ...employee,
      ...values,
    })
  }

  return (
    <section className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Edit Employee</h1>
        <p className="mt-2 text-sm text-slate-500">
          Update the details for {employee.name}.
        </p>
      </div>
      <EmployeeForm
        employees={employees}
        initialValues={initialValues}
        excludeEmployeeId={employee.id}
        submitLabel="Save Changes"
        onSubmit={handleUpdate}
        onCancel={onCancel}
      />
    </section>
  )
}
