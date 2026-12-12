export interface Employee {
  id: string
  name: string
  email: string
  phone: string
  department: string
  designation: string
  joiningDate: string
  status: 'Active' | 'Inactive' | 'On Leave'
}
