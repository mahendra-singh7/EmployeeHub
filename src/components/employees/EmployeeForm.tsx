import { useState } from 'react'
import type { Employee } from '../../types/employee'

export type EmployeeFormValues = Omit<Employee, 'id'>

interface EmployeeFormProps {
  employees: Employee[]
  initialValues?: EmployeeFormValues
  submitLabel?: string
  excludeEmployeeId?: string
  departments?: string[]
  designations?: string[]
  onSubmit: (values: EmployeeFormValues) => void
  onCancel: () => void
}

const emptyValues: EmployeeFormValues = {
  name: '',
  email: '',
  phone: '',
  department: '',
  designation: '',
  joiningDate: '',
  status: 'Active',
}

export default function EmployeeForm({
  employees,
  initialValues = emptyValues,
  submitLabel = 'Save Employee',
  excludeEmployeeId,
  departments = ['Engineering', 'Marketing', 'Human Resources', 'Finance', 'Sales'],
  designations = [],
  onSubmit,
  onCancel,
}: EmployeeFormProps) {
  const [form, setForm] = useState<EmployeeFormValues>(initialValues)
  const [error, setError] = useState('')

  function updateField(field: keyof EmployeeFormValues, value: string) {
    setError('')
    setForm((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const name = form.name.trim()
    const email = form.email.trim().toLowerCase()
    const phone = form.phone.trim()
    const department = form.department.trim()
    const designation = form.designation.trim()
    const joiningDate = form.joiningDate
    const status = form.status

    if (name.length < 2) {
      setError('Name must contain at least 2 characters.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError('Enter a valid email address.')
      return
    }
    if (phone) {
      const digits = phone.replace(/\D/g, '')
      if (!/^\+?[0-9][0-9\s().-]*$/.test(phone) || digits.length < 7 || digits.length > 15) {
        setError('Enter a valid phone number with 7 to 15 digits.')
        return
      }
    }
    if (!department) {
      setError('Department is required.')
      return
    }
    if (designation.length < 2) {
      setError('Designation must contain at least 2 characters.')
      return
    }
    if (!joiningDate) {
      setError('Joining date is required.')
      return
    }
    if (new Date(`${joiningDate}T00:00:00`) > new Date()) {
      setError('Joining date cannot be in the future.')
      return
    }
    if (employees.some((employee) =>
      employee.id !== excludeEmployeeId
      && employee.email.toLowerCase() === email,
    )) {
      setError('This email address is already in use.')
      return
    }

    onSubmit({
      name,
      email,
      phone,
      department,
      designation,
      joiningDate,
      status,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="form-card">
      {error && (
        <div role="alert" className="form-error">
          {error}
        </div>
      )}

      <div className="form-grid">
        <label className="form-field">
          Name
          <input
            required
            value={form.name}
            onChange={(event) => updateField('name', event.target.value)}
            placeholder="Enter full name"
            className="form-control"
          />
        </label>

        <label className="form-field">
          Email
          <input
            required
            type="email"
            value={form.email}
            onChange={(event) => updateField('email', event.target.value)}
            placeholder="employee@company.com"
            className="form-control"
          />
        </label>

        <label className="form-field">
          Phone
          <input
            type="tel"
            inputMode="tel"
            pattern="\+?[0-9][0-9\s().-]*"
            maxLength={25}
            title="Enter 7 to 15 digits; letters are not allowed"
            value={form.phone}
            onChange={(event) => updateField('phone', event.target.value)}
            placeholder="+1 (555) 000-0000"
            className="form-control"
          />
        </label>

        <label className="form-field">
          Department
          <select
            required
            value={form.department}
            onChange={(event) => updateField('department', event.target.value)}
            className="form-control"
          >
            <option value="">Select department</option>
            {departments.map((department) => (
              <option key={department} value={department}>{department}</option>
            ))}
          </select>
        </label>

        <label className="form-field">
          Designation
          <select
            required
            value={form.designation}
            onChange={(event) => updateField('designation', event.target.value)}
            className="form-control"
          >
            <option value="">Select designation</option>
            {designations.map((designation) => (
              <option key={designation} value={designation}>{designation}</option>
            ))}
          </select>
        </label>

        <label className="form-field">
          Joining Date
          <input
            required
            type="date"
            value={form.joiningDate}
            onChange={(event) => updateField('joiningDate', event.target.value)}
            className="form-control"
          />
        </label>

        <label className="form-field">
          Employment Status
          <select
            required
            value={form.status}
            onChange={(event) => updateField('status', event.target.value)}
            className="form-control"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="On Leave">On Leave</option>
          </select>
        </label>
      </div>

      <div className="form-actions">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  )
}
