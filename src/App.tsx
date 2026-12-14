import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import {
  BriefcaseBusiness,
  Building2,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Eye,
  Menu,
  Moon,
  Pencil,
  Plus,
  Search,
  Settings,
  Sun,
  Trash2,
  Type,
  UsersRound,
} from 'lucide-react'
import EmployeeList from './pages/EmployeeList'

type ActiveNav = 'employees' | 'departments' | 'designations' | 'settings' | 'help'
type FontSize = 'small' | 'medium' | 'large'

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    localStorage.getItem('employeehub-theme') === 'dark' ? 'dark' : 'light',
  )
  const [fontSize, setFontSize] = useState<FontSize>(() => {
    const saved = localStorage.getItem('employeehub-font-size')
    return saved === 'small' || saved === 'large' ? saved : 'medium'
  })
  const [sidebarCollapsed, setSidebarCollapsed] = useState(
    () => localStorage.getItem('employeehub-sidebar-collapsed') === 'true',
  )
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeNav, setActiveNav] = useState<ActiveNav>('employees')
  const [globalSearch, setGlobalSearch] = useState('')
  const [departments, setDepartments] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('employeehub-departments') || '[]') as string[]
      return saved.length ? saved : ['Engineering', 'Marketing', 'Human Resources', 'Finance', 'Sales']
    } catch {
      return ['Engineering', 'Marketing', 'Human Resources', 'Finance', 'Sales']
    }
  })
  const [designations, setDesignations] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('employeehub-designations') || '[]') as string[]
      return saved.length ? saved : ['Senior Product Designer', 'Marketing Manager', 'HR Specialist', 'Financial Analyst']
    } catch {
      return ['Senior Product Designer', 'Marketing Manager', 'HR Specialist', 'Financial Analyst']
    }
  })
  const [managementDraft, setManagementDraft] = useState('')
  const [managementModalOpen, setManagementModalOpen] = useState(false)
  const [managementError, setManagementError] = useState('')
  const [managementEditing, setManagementEditing] = useState<string | null>(null)
  const [managementViewing, setManagementViewing] = useState<string | null>(null)
  const [managementDeleting, setManagementDeleting] = useState<string | null>(null)
  const normalizedGlobalSearch = globalSearch.trim().toLowerCase()
  const filteredDepartments = useMemo(
    () => departments.filter((department) => department.toLowerCase().includes(normalizedGlobalSearch)),
    [departments, normalizedGlobalSearch],
  )
  const filteredDesignations = useMemo(
    () => designations.filter((designation) => designation.toLowerCase().includes(normalizedGlobalSearch)),
    [designations, normalizedGlobalSearch],
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('employeehub-theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.dataset.fontSize = fontSize
    localStorage.setItem('employeehub-font-size', fontSize)
  }, [fontSize])

  useEffect(() => {
    localStorage.setItem('employeehub-sidebar-collapsed', String(sidebarCollapsed))
  }, [sidebarCollapsed])

  useEffect(() => {
    localStorage.setItem('employeehub-departments', JSON.stringify(departments))
  }, [departments])

  useEffect(() => {
    localStorage.setItem('employeehub-designations', JSON.stringify(designations))
  }, [designations])

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        document.querySelector<HTMLInputElement>('.global-search input')?.focus()
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return

      if (managementDeleting) {
        setManagementDeleting(null)
      } else if (managementViewing) {
        setManagementViewing(null)
      } else if (managementModalOpen) {
        setManagementModalOpen(false)
        setManagementError('')
        setManagementEditing(null)
      } else if (mobileMenuOpen) {
        setMobileMenuOpen(false)
      } else {
        return
      }

      event.preventDefault()
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [managementDeleting, managementViewing, managementModalOpen, mobileMenuOpen])

  useEffect(() => {
    const shouldLockScroll = mobileMenuOpen
      || managementModalOpen
      || Boolean(managementViewing)
      || Boolean(managementDeleting)

    document.body.style.overflow = shouldLockScroll ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen, managementModalOpen, managementViewing, managementDeleting])

  function navigate(page: ActiveNav) {
    setActiveNav(page)
    setGlobalSearch('')
    setMobileMenuOpen(false)
  }

  function toggleSidebar() {
    if (window.innerWidth < 768) {
      setMobileMenuOpen((current) => !current)
    } else {
      setSidebarCollapsed((current) => !current)
    }
  }

  const navItems: Array<{
    id: ActiveNav
    label: string
    description: string
    icon: typeof UsersRound
  }> = [
    { id: 'employees', label: 'Employee Management', description: 'Add, Edit, Delete and View employees', icon: UsersRound },
    { id: 'departments', label: 'Departments', description: 'Create and manage departments', icon: Building2 },
    { id: 'designations', label: 'Designations', description: 'Manage employee job titles', icon: BriefcaseBusiness },
  ]

  const pageTitle: Record<ActiveNav, { title: string; subtitle: string }> = {
    employees: { title: 'Employee Management', subtitle: 'Manage your team members efficiently.' },
    departments: { title: 'Departments', subtitle: 'Create and manage company departments.' },
    designations: { title: 'Designations', subtitle: 'Manage employee job titles.' },
    settings: { title: 'Settings', subtitle: 'Customize your EmployeeHub preferences.' },
    help: { title: 'Help & Support', subtitle: 'Find basic help and application information.' },
  }

  return (
    <div className={`app-shell ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      {mobileMenuOpen && (
        <button
          type="button"
          className="drawer-backdrop"
          aria-label="Close navigation"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <aside className={`sidebar ${mobileMenuOpen ? 'sidebar-mobile-open' : ''}`}>
        <div className="brand">
          <span className="brand-mark" aria-label="EmployeeHub">
            <UsersRound size={20} strokeWidth={2} />
          </span>
          <span className="brand-name">EmployeeHub</span>
          <button
            type="button"
            className="sidebar-chevron tooltip"
            data-tooltip={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            onClick={toggleSidebar}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                type="button"
                key={item.id}
                className={`nav-item tooltip ${activeNav === item.id ? 'nav-item-active' : ''}`}
                data-tooltip={item.label}
                onClick={() => navigate(item.id)}
              >
                <Icon size={20} strokeWidth={1.9} />
                <span className="nav-copy">
                  <strong>{item.label}</strong>
                </span>
                <ChevronRight className="nav-arrow" size={15} />
              </button>
            )
          })}

          <button
            type="button"
            className={`nav-item tooltip ${activeNav === 'settings' ? 'nav-item-active' : ''}`}
            data-tooltip="Settings"
            onClick={() => {
              navigate('settings')
            }}
          >
            <Settings size={20} strokeWidth={1.9} />
            <span className="nav-copy">
              <strong>Settings</strong>
            </span>
            <ChevronRight className="nav-arrow" size={15} />
          </button>

          <button
            type="button"
            className={`nav-item nav-item-help tooltip ${activeNav === 'help' ? 'nav-item-active' : ''}`}
            data-tooltip="Help & Support"
            onClick={() => navigate('help')}
          >
            <CircleHelp size={20} strokeWidth={1.9} />
            <span className="nav-copy">
              <strong>Help &amp; Support</strong>
            </span>
            <ChevronRight className="nav-arrow" size={15} />
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-footer-avatar"><UsersRound size={21} /></div>
          <div className="sidebar-footer-copy">
            <strong>EmployeeHub</strong>
            <small>v1.0.0</small>
          </div>
        </div>
      </aside>

      <div className="app-main">
        <header className="top-navbar">
          <div className="navbar-left">
            <button
              type="button"
              className="mobile-menu-button tooltip"
              data-tooltip="Open Navigation"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
              aria-expanded={mobileMenuOpen}
            >
              <Menu size={19} />
            </button>
            {(activeNav === 'employees' || activeNav === 'departments' || activeNav === 'designations') && (
              <label className="global-search tooltip" data-tooltip={
                activeNav === 'employees'
                  ? 'Search Employees'
                  : activeNav === 'departments'
                    ? 'Search Departments'
                    : 'Search Designations'
              }>
                <Search size={17} />
                <input
                  type="search"
                  value={globalSearch}
                  onChange={(event) => setGlobalSearch(event.target.value)}
                  placeholder={
                    activeNav === 'employees'
                      ? 'Search employees...'
                      : activeNav === 'departments'
                        ? 'Search departments...'
                        : 'Search designations...'
                  }
                  aria-label={
                    activeNav === 'employees'
                      ? 'Search employees'
                      : activeNav === 'departments'
                        ? 'Search departments'
                        : 'Search designations'
                  }
                />
                <kbd>Ctrl + K</kbd>
              </label>
            )}
          </div>

          <div className="navbar-actions">
            <button
              type="button"
              className="theme-toggle tooltip"
              data-tooltip={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Theme`}
              onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <label className="font-size-picker">
              <Type size={17} />
              <select
                value={fontSize}
                onChange={(event) => setFontSize(event.target.value as FontSize)}
                aria-label="Font size"
              >
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
              </select>
            </label>
          </div>
        </header>

        <main className="content-area">
          {activeNav === 'employees' && (
            <EmployeeList globalSearch={globalSearch} onGlobalSearchChange={setGlobalSearch} />
          )}

          {activeNav === 'departments' && (
            <section className="management-page">
              <div className="page-heading">
                <div><h1>{pageTitle.departments.title}</h1><p>{pageTitle.departments.subtitle}</p></div>
                <button type="button" className="primary-button" onClick={() => {
                  setManagementDraft('')
                  setManagementEditing(null)
                  setManagementError('')
                  setManagementModalOpen(true)
                }}>
                  <Plus size={16} /> Add Department
                </button>
              </div>
              <ManagementList
                title="Departments"
                items={filteredDepartments}
                icon={<Building2 size={18} />}
                onView={setManagementViewing}
                onEdit={(value) => {
                  setManagementDraft(value)
                  setManagementEditing(value)
                  setManagementError('')
                  setManagementModalOpen(true)
                }}
                onDelete={setManagementDeleting}
              />
            </section>
          )}

          {activeNav === 'designations' && (
            <section className="management-page">
              <div className="page-heading">
                <div><h1>{pageTitle.designations.title}</h1><p>{pageTitle.designations.subtitle}</p></div>
                <button type="button" className="primary-button" onClick={() => {
                  setManagementDraft('')
                  setManagementEditing(null)
                  setManagementError('')
                  setManagementModalOpen(true)
                }}>
                  <Plus size={16} /> Add Designation
                </button>
              </div>
              <ManagementList
                title="Designations"
                items={filteredDesignations}
                icon={<BriefcaseBusiness size={18} />}
                onView={setManagementViewing}
                onEdit={(value) => {
                  setManagementDraft(value)
                  setManagementEditing(value)
                  setManagementError('')
                  setManagementModalOpen(true)
                }}
                onDelete={setManagementDeleting}
              />
            </section>
          )}

          {activeNav === 'settings' && (
            <section className="settings-page">
              <div className="page-heading">
                <div><h1>{pageTitle.settings.title}</h1><p>{pageTitle.settings.subtitle}</p></div>
              </div>

              <div className="settings-page-grid">
                <div id="settings-theme" className="settings-card">
                  <div><h2>Theme</h2><p>Choose how EmployeeHub looks on this device.</p></div>
                  <div className="theme-options">
                    <button type="button" className={theme === 'light' ? 'theme-option theme-option-active' : 'theme-option'} onClick={() => setTheme('light')}>
                      <Sun size={18} /> Light
                    </button>
                    <button type="button" className={theme === 'dark' ? 'theme-option theme-option-active' : 'theme-option'} onClick={() => setTheme('dark')}>
                      <Moon size={18} /> Dark
                    </button>
                  </div>
                </div>

                <div id="settings-font" className="settings-card settings-card-column">
                  <div><h2>Font Size</h2><p>Choose a comfortable text size for the application.</p></div>
                  <div className="font-options">
                    {(['small', 'medium', 'large'] as FontSize[]).map((size) => (
                      <button
                        type="button"
                        key={size}
                        className={fontSize === size ? 'font-option font-option-active' : 'font-option'}
                        onClick={() => setFontSize(size)}
                      >
                        <Type size={size === 'small' ? 14 : size === 'medium' ? 18 : 22} />
                        {size[0].toUpperCase() + size.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </section>
          )}

          {activeNav === 'help' && (
            <section className="settings-page">
              <div className="page-heading">
                <div><h1>{pageTitle.help.title}</h1><p>{pageTitle.help.subtitle}</p></div>
              </div>
              <div className="help-card">
                <CircleHelp size={28} />
                <div>
                  <h2>EmployeeHub Help</h2>
                  <p>Use Employee Management to search, add, view, edit, and delete employee records. Use Settings to change the theme and font size.</p>
                </div>
              </div>
            </section>
          )}
        </main>
      </div>

      {managementModalOpen && (
        <div
          className="modal-overlay"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setManagementModalOpen(false)
              setManagementError('')
              setManagementEditing(null)
            }
          }}
        >
          <form
            className="modal-card management-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="management-modal-title"
            onSubmit={(event) => {
              event.preventDefault()
              const value = managementDraft.trim()
              if (!value) {
                setManagementError(`Enter a ${activeNav === 'departments' ? 'department' : 'designation'} name.`)
                return
              }
              if (activeNav === 'departments') {
                if (departments.some((item) =>
                  item !== managementEditing
                  && item.toLowerCase() === value.toLowerCase(),
                )) {
                  setManagementError('This department already exists.')
                  return
                }
                if (managementEditing) {
                  setDepartments((current) =>
                    current.map((item) => item === managementEditing ? value : item),
                  )
                } else {
                  setDepartments((current) => [...current, value])
                }
              } else {
                if (designations.some((item) =>
                  item !== managementEditing
                  && item.toLowerCase() === value.toLowerCase(),
                )) {
                  setManagementError('This designation already exists.')
                  return
                }
                if (managementEditing) {
                  setDesignations((current) =>
                    current.map((item) => item === managementEditing ? value : item),
                  )
                } else {
                  setDesignations((current) => [...current, value])
                }
              }
              setManagementDraft('')
              setManagementError('')
              setManagementEditing(null)
              setManagementModalOpen(false)
            }}
          >
            <div className="modal-header">
              <div>
                <h2 id="management-modal-title">
                  {managementEditing ? 'Edit' : 'Add'} {activeNav === 'departments' ? 'Department' : 'Designation'}
                </h2>
                <p>
                  {managementEditing ? 'Update the' : 'Create a new'} {activeNav === 'departments' ? 'department' : 'designation'}.
                </p>
              </div>
              <button type="button" onClick={() => {
                setManagementModalOpen(false)
                setManagementError('')
                setManagementEditing(null)
              }} aria-label="Close">×</button>
            </div>
            <label className="form-field management-modal-field">
              {activeNav === 'departments' ? 'Department Name' : 'Designation Name'}
              <input
                autoFocus
                value={managementDraft}
                onChange={(event) => {
                  setManagementDraft(event.target.value)
                  setManagementError('')
                }}
                placeholder={activeNav === 'departments' ? 'Enter department name' : 'Enter designation name'}
                className="form-control"
              />
            </label>
            {managementError && <div className="form-error" role="alert">{managementError}</div>}
            <div className="modal-actions">
              {managementEditing && (
                <button type="button" className="secondary-button" onClick={() => {
                  setManagementModalOpen(false)
                  setManagementError('')
                  setManagementEditing(null)
                }}>Cancel</button>
              )}
              <button type="submit" className="primary-button">
                {managementEditing
                  ? 'Save Changes'
                  : `Save ${activeNav === 'departments' ? 'Department' : 'Designation'}`}
              </button>
            </div>
          </form>
        </div>
      )}

      {managementViewing && (
        <div
          className="modal-overlay"
          role="presentation"
          onMouseDown={(event) => event.target === event.currentTarget && setManagementViewing(null)}
        >
          <div className="modal-card management-modal" role="dialog" aria-modal="true" aria-labelledby="management-view-title">
            <div className="modal-header">
              <div>
                <h2 id="management-view-title">
                  {activeNav === 'departments' ? 'Department Details' : 'Designation Details'}
                </h2>
              </div>
              <button type="button" onClick={() => setManagementViewing(null)} aria-label="Close">×</button>
            </div>
            <div className="management-view-name">
              {activeNav === 'departments' ? <Building2 size={20} /> : <BriefcaseBusiness size={20} />}
              <strong>{managementViewing}</strong>
            </div>
            <div className="modal-actions">
              <button type="button" className="secondary-button" onClick={() => setManagementViewing(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {managementDeleting && (
        <div
          className="modal-overlay"
          role="presentation"
          onMouseDown={(event) => event.target === event.currentTarget && setManagementDeleting(null)}
        >
          <div className="modal-card delete-modal" role="dialog" aria-modal="true" aria-labelledby="management-delete-title">
            <div className="delete-icon" aria-hidden="true"><Trash2 size={18} /></div>
            <h2 id="management-delete-title">
              Delete {activeNav === 'departments' ? 'Department' : 'Designation'}
            </h2>
            <p>
              Are you sure you want to delete <strong>{managementDeleting}</strong>? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button type="button" className="secondary-button" onClick={() => setManagementDeleting(null)}>Cancel</button>
              <button type="button" className="danger-button" onClick={() => {
                if (activeNav === 'departments') {
                  setDepartments((current) => current.filter((item) => item !== managementDeleting))
                } else {
                  setDesignations((current) => current.filter((item) => item !== managementDeleting))
                }
                setManagementDeleting(null)
              }}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ManagementList({
  title,
  items,
  icon,
  onView,
  onEdit,
  onDelete,
}: {
  title: string
  items: string[]
  icon: ReactNode
  onView: (value: string) => void
  onEdit: (value: string) => void
  onDelete: (value: string) => void
}) {
  return (
    <div className="simple-list-card">
      <div className="simple-list-header"><h2>{title}</h2><span>{items.length} records</span></div>
      {items.map((item) => (
        <div className="simple-list-row" key={item}>
          <span className="simple-list-icon">{icon}</span>
          <strong>{item}</strong>
          <div className="row-actions management-row-actions">
            <button type="button" className="icon-action tooltip" data-tooltip={`View ${title.slice(0, -1)} Details`} onClick={() => onView(item)} aria-label={`View ${item}`}><Eye size={15} /></button>
            <button type="button" className="icon-action tooltip" data-tooltip={`Edit ${title.slice(0, -1)}`} onClick={() => onEdit(item)} aria-label={`Edit ${item}`}><Pencil size={15} /></button>
            <button type="button" className="icon-action icon-action-danger tooltip" data-tooltip={`Delete ${title.slice(0, -1)}`} onClick={() => onDelete(item)} aria-label={`Delete ${item}`}><Trash2 size={15} /></button>
          </div>
        </div>
      ))}
    </div>
  )
}
