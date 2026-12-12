import EmployeeForm, {
  type EmployeeFormValues,
} from '../components/employees/EmployeeForm'
import type { Employee } from '../types/employee'

interface EditEmployeeProps {
  employee: Employee
  employees: Employee[]
  onUpdate: (employee: Employee) => void
  onCancel: () => void
  departments?: string[]
  designations?: string[]
}

export default function EditEmployee({
  employee,
  employees,
  onUpdate,
  onCancel,
  departments,
  designations,
}: EditEmployeeProps) {
  const initialValues: EmployeeFormValues = {
    name: employee.name,
    email: employee.email,
    phone: employee.phone,
    department: employee.department,
    designation: employee.designation,
    joiningDate: employee.joiningDate,
    status: employee.status,
  }

  function handleUpdate(values: EmployeeFormValues) {
    onUpdate({
      ...employee,
      ...values,
    })
  }

  return (
    <section className="management-page">
      <div className="page-heading">
        <div>
          <h1>Edit Employee</h1>
          <p>
          Update the details for {employee.name}.
          </p>
        </div>
      </div>
      <EmployeeForm
        employees={employees}
        departments={departments}
        designations={designations}
        initialValues={initialValues}
        excludeEmployeeId={employee.id}
        submitLabel="Save Changes"
        onSubmit={handleUpdate}
        onCancel={onCancel}
      />
    </section>
  )
}
