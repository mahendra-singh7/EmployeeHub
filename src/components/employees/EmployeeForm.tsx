import { useState } from 'react'
import type { Employee } from '../../types/employee'

export type EmployeeFormValues = Omit<Employee, 'id'>

interface EmployeeFormProps {
  employees: Employee[]
  initialValues?: EmployeeFormValues
  submitLabel?: string
  excludeEmployeeId?: string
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
}

export default function EmployeeForm({
  employees,
  initialValues = emptyValues,
  submitLabel = 'Save Employee',
  excludeEmployeeId,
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
      if (!/^[+\d][\d\s().-]*$/.test(phone) || digits.length < 7 || digits.length > 15) {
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
    })
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      {error && (
        <div role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold text-slate-700">
          Name
          <input
            required
            value={form.name}
            onChange={(event) => updateField('name', event.target.value)}
            placeholder="Enter full name"
            className="mt-2 h-11 w-full rounded-lg border border-slate-300 px-3 font-normal outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </label>

        <label className="text-sm font-semibold text-slate-700">
          Email
          <input
            required
            type="email"
            value={form.email}
            onChange={(event) => updateField('email', event.target.value)}
            placeholder="employee@company.com"
            className="mt-2 h-11 w-full rounded-lg border border-slate-300 px-3 font-normal outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </label>

        <label className="text-sm font-semibold text-slate-700">
          Phone
          <input
            type="tel"
            value={form.phone}
            onChange={(event) => updateField('phone', event.target.value)}
            placeholder="+1 (555) 000-0000"
            className="mt-2 h-11 w-full rounded-lg border border-slate-300 px-3 font-normal outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </label>

        <label className="text-sm font-semibold text-slate-700">
          Department
          <select
            required
            value={form.department}
            onChange={(event) => updateField('department', event.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-slate-300 px-3 font-normal outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          >
            <option value="">Select department</option>
            <option value="Engineering">Engineering</option>
            <option value="Marketing">Marketing</option>
            <option value="Human Resources">Human Resources</option>
            <option value="Finance">Finance</option>
            <option value="Sales">Sales</option>
          </select>
        </label>

        <label className="text-sm font-semibold text-slate-700">
          Designation
          <input
            required
            value={form.designation}
            onChange={(event) => updateField('designation', event.target.value)}
            placeholder="Enter designation"
            className="mt-2 h-11 w-full rounded-lg border border-slate-300 px-3 font-normal outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </label>

        <label className="text-sm font-semibold text-slate-700">
          Joining Date
          <input
            required
            type="date"
            value={form.joiningDate}
            onChange={(event) => updateField('joiningDate', event.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-slate-300 px-3 font-normal outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </label>
      </div>

      <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-5">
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
