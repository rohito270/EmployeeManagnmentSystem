
import { useState } from 'react';
import './App.css';

const initialEmployees = [
  {
    id: 'EMP001', firstName: 'John', lastName: 'Smith',
    email: 'john@gmail.com', mobile: '9876543210',
    gender: 'Male', dob: '1998-05-12',
    department: 'IT', designation: 'Developer',
    salary: '45000', joiningDate: '2023-01-10',
    address: 'Pune, Maharashtra', status: true
  },
  {
    id: 'EMP002', firstName: 'Sarah', lastName: 'Wilson',
    email: 'sarah@gmail.com', mobile: '9876543211',
    gender: 'Female', dob: '1997-08-20',
    department: 'HR', designation: 'HR Manager',
    salary: '55000', joiningDate: '2022-04-15',
    address: 'Mumbai, Maharashtra', status: true
  },
  {
    id: 'EMP003', firstName: 'Michael', lastName: 'Brown',
    email: 'michael@gmail.com', mobile: '9876543212',
    gender: 'Male', dob: '1995-02-11',
    department: 'Finance', designation: 'Accountant',
    salary: '40000', joiningDate: '2023-06-01',
    address: 'Nashik, Maharashtra', status: false
  },
  {
    id: 'EMP004', firstName: 'Emily', lastName: 'Davis',
    email: 'emily@gmail.com', mobile: '9876543213',
    gender: 'Female', dob: '1999-11-05',
    department: 'IT', designation: 'Designer',
    salary: '42000', joiningDate: '2024-01-12',
    address: 'Pune, Maharashtra', status: true
  },
  {
    id: 'EMP005', firstName: 'David', lastName: 'Miller',
    email: 'david@gmail.com', mobile: '9876543214',
    gender: 'Male', dob: '1996-07-18',
    department: 'Marketing', designation: 'Executive',
    salary: '38000', joiningDate: '2024-03-20',
    address: 'Nagpur, Maharashtra', status: true
  }
];

const emptyForm = {
  firstName: '',
  lastName: '',
  email: '',
  mobile: '',
  gender: '',
  dob: '',
  department: '',
  designation: '',
  salary: '',
  joiningDate: '',
  address: ''
};

function App() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState('Dashboard');
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [message, setMessage] = useState('');

  // Dashboard statistics
  const active = employees.filter(e => e.status).length;
  const inactive = employees.length - active;
  const departments = new Set(
    employees.map(e => e.department)
  ).size;

  // Employee search
  const filteredEmployees = employees.filter(e =>
    `${e.firstName} ${e.lastName} ${e.email} ${e.id} ${e.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Open registration form
  const openAddForm = () => {
    setForm({ ...emptyForm });
    setEditingId(null);
    setSelectedEmployee(null);
    setPage('Add Employee');
    setMessage('');
  };

  // Open edit form
  const editEmployee = (employee) => {
    const { id, ...details } = employee;

    setForm({ ...details });
    setEditingId(id);
    setSelectedEmployee(null);
    setPage('Add Employee');
    setMessage('');
  };

  // Save or update employee
  const saveEmployee = (event) => {
    event.preventDefault();

    const duplicate = employees.some(
      e =>
        e.email.toLowerCase() === form.email.trim().toLowerCase() &&
        e.id !== editingId
    );

    if (duplicate) {
      alert('Email address already exists!');
      return;
    }

    const cleanedForm = {
      ...form,
      email: form.email.trim(),
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim()
    };

    if (editingId) {
      setEmployees(prev =>
        prev.map(e =>
          e.id === editingId
            ? {
                ...cleanedForm,
                id: editingId,
                status: e.status
              }
            : e
        )
      );

      setMessage('Employee updated successfully!');

    } else {
      const nextId =
        employees.reduce(
          (max, e) =>
            Math.max(
              max,
              Number(e.id.replace('EMP', '')) || 0
            ),
          0
        ) + 1;

      const newEmployee = {
        ...cleanedForm,
        id: `EMP${String(nextId).padStart(3, '0')}`,
        status: true
      };

      setEmployees(prev => [...prev, newEmployee]);

      setMessage('Employee registered successfully!');
    }

    setForm({ ...emptyForm });
    setEditingId(null);
    setPage('Employees');
    setSelectedEmployee(null);
    setSearch('');
  };

  // Delete employee
  const deleteEmployee = (id) => {
    if (window.confirm(`Are you sure you want to delete ${id}?`)) {
      setEmployees(prev =>
        prev.filter(e => e.id !== id)
      );

      if (selectedEmployee?.id === id) {
        setSelectedEmployee(null);
      }

      setMessage('Employee deleted successfully!');
    }
  };

  // Change employee status
  const toggleStatus = (id) => {
    setEmployees(prev =>
      prev.map(e =>
        e.id === id
          ? { ...e, status: !e.status }
          : e
      )
    );

    setSelectedEmployee(prev =>
      prev?.id === id
        ? { ...prev, status: !prev.status }
        : prev
    );

    setMessage('Employee status updated successfully!');
  };

  // Update form fields
  const updateField = (event) => {
    const { name, value } = event.target;

    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Show employee list
  const showEmployees = () => {
    setPage('Employees');
    setSelectedEmployee(null);
  };

  // View employee
  const viewEmployee = (employee) => {
    setSelectedEmployee(employee);
    setPage('Employee Details');
  };

  return (
    <div className="app-layout">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="brand">
          EMS<span>.</span>
        </div>

        <p className="menu-heading">MAIN MENU</p>

        <nav className="navigation">

          <button
            className={page === 'Dashboard' ? 'nav-item active' : 'nav-item'}
            onClick={() => {
              setPage('Dashboard');
              setSelectedEmployee(null);
            }}
          >
            ▦ <span>Dashboard</span>
          </button>

          <button
            className={page === 'Employees' || page === 'Employee Details' ? 'nav-item active' : 'nav-item'}
            onClick={showEmployees}
          >
            ♙ <span>Employees</span>
          </button>

          <button
            className={page === 'Add Employee' ? 'nav-item active' : 'nav-item'}
            onClick={openAddForm}
          >
            ＋ <span>Add Employee</span>
          </button>

        </nav>

        <div className="sidebar-bottom">
          <div className="admin-avatar">A</div>

          <div>
            <strong>Admin User</strong>
            <small>Administrator</small>
          </div>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* HEADER */}
        <header className="topbar">

          <div>
            <h1>Employee Management System</h1>
            <p>Welcome back! Manage your employees here.</p>
          </div>

          <div className="top-admin">
            <div className="top-avatar">A</div>

            <div>
              <strong>Admin User</strong>
              <small>Administrator</small>
            </div>
          </div>

        </header>

        {/* SUCCESS MESSAGE */}
        {message && (
          <div className="success-message">
            <span>✓ {message}</span>

            <button
              type="button"
              onClick={() => setMessage('')}
            >
              ×
            </button>
          </div>
        )}

        {/* DASHBOARD STATISTICS */}
        <section className="stats-grid">

          <div className="stat-card blue-card">
            <div className="stat-icon">♙</div>
            <p>Total Employees</p>
            <h2>{employees.length}</h2>
            <small>Registered employees</small>
          </div>

          <div className="stat-card green-card">
            <div className="stat-icon">✓</div>
            <p>Active Employees</p>
            <h2>{active}</h2>
            <small>Currently working</small>
          </div>

          <div className="stat-card orange-card">
            <div className="stat-icon">◷</div>
            <p>Inactive Employees</p>
            <h2>{inactive}</h2>
            <small>Currently inactive</small>
          </div>

          <div className="stat-card purple-card">
            <div className="stat-icon">▤</div>
            <p>Departments</p>
            <h2>{departments}</h2>
            <small>Total departments</small>
          </div>

        </section>

        {/* ADD / EDIT EMPLOYEE FORM */}
        {page === 'Add Employee' && (

          <section className="content-card form-card">

            <div className="section-header">

              <div>
                <h2>
                  {editingId
                    ? 'Update Employee'
                    : 'Employee Registration'}
                </h2>

                <p>Enter employee information below.</p>
              </div>

              <button
                type="button"
                className="secondary-button"
                onClick={showEmployees}
              >
                ✕ Close
              </button>

            </div>

            <form
              onSubmit={saveEmployee}
              className="employee-form"
            >

              <div className="form-grid">

                <div className="form-group">
                  <label>First Name *</label>
                  <input
                    name="firstName"
                    value={form.firstName}
                    onChange={updateField}
                    required
                    maxLength="50"
                    placeholder="Enter first name"
                  />
                </div>

                <div className="form-group">
                  <label>Last Name *</label>
                  <input
                    name="lastName"
                    value={form.lastName}
                    onChange={updateField}
                    required
                    maxLength="50"
                    placeholder="Enter last name"
                  />
                </div>

                <div className="form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={updateField}
                    required
                    placeholder="example@gmail.com"
                  />
                </div>

                <div className="form-group">
                  <label>Mobile Number *</label>
                  <input
                    type="tel"
                    name="mobile"
                    value={form.mobile}
                    onChange={updateField}
                    required
                    pattern="[0-9]{10}"
                    maxLength="10"
                    title="Enter a valid 10-digit mobile number"
                    placeholder="10-digit mobile number"
                  />
                </div>

                <div className="form-group">
                  <label>Gender *</label>
                  <select
                    name="gender"
                    value={form.gender}
                    onChange={updateField}
                    required
                  >
                    <option value="">Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Date of Birth *</label>
                  <input
                    type="date"
                    name="dob"
                    value={form.dob}
                    onChange={updateField}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Department *</label>
                  <select
                    name="department"
                    value={form.department}
                    onChange={updateField}
                    required
                  >
                    <option value="">Select Department</option>
                    <option>IT</option>
                    <option>HR</option>
                    <option>Finance</option>
                    <option>Marketing</option>
                    <option>Sales</option>
                    <option>Operations</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Designation *</label>
                  <input
                    name="designation"
                    value={form.designation}
                    onChange={updateField}
                    required
                    placeholder="Enter designation"
                  />
                </div>

                <div className="form-group">
                  <label>Salary (₹) *</label>
                  <input
                    type="number"
                    name="salary"
                    value={form.salary}
                    onChange={updateField}
                    required
                    min="1"
                    placeholder="Enter salary"
                  />
                </div>

                <div className="form-group">
                  <label>Joining Date *</label>
                  <input
                    type="date"
                    name="joiningDate"
                    value={form.joiningDate}
                    onChange={updateField}
                    required
                  />
                </div>

                <div className="form-group full-width">
                  <label>Address *</label>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={updateField}
                    required
                    rows="4"
                    placeholder="Enter complete address"
                  />
                </div>

              </div>

              <div className="form-actions">

                <button
                  type="button"
                  className="secondary-button"
                  onClick={showEmployees}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  {editingId
                    ? 'Update Employee'
                    : 'Save Employee'}
                </button>

              </div>

            </form>

          </section>
        )}

        {/* EMPLOYEE LIST */}
        {(page === 'Dashboard' || page === 'Employees') && (

          <section className="content-card employee-section">

            <div className="section-header">

              <div>
                <h2>
                  {page === 'Dashboard'
                    ? 'Employee List'
                    : 'All Employees'}
                </h2>

                <p>Manage your organization's employees.</p>
              </div>

              <button
                className="primary-button"
                onClick={openAddForm}
              >
                ＋ Add Employee
              </button>

            </div>

            <div className="table-tools">

              <input
                type="search"
                placeholder="Search by ID, name, email or department..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />

              <button
                className="secondary-button"
                onClick={() => setSearch('')}
              >
                Clear Search
              </button>

            </div>

            <div className="table-container">

              <table>

                <thead>
                  <tr>
                    <th>Employee ID</th>
                    <th>Employee Name</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Designation</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredEmployees.map(employee => (

                    <tr key={employee.id}>

                      <td>
                        <strong className="employee-id">
                          {employee.id}
                        </strong>
                      </td>

                      <td>
                        <strong>
                          {employee.firstName} {employee.lastName}
                        </strong>
                      </td>

                      <td>{employee.email}</td>

                      <td>{employee.department}</td>

                      <td>{employee.designation}</td>

                      <td>
                        <span
                          className={
                            employee.status
                              ? 'status active-status'
                              : 'status inactive-status'
                          }
                        >
                          {employee.status ? 'Active' : 'Inactive'}
                        </span>
                      </td>

                      <td>
                        <div className="action-buttons">

                          <button
                            className="view-button"
                            onClick={() => viewEmployee(employee)}
                          >
                            View
                          </button>

                          <button
                            className="edit-button"
                            onClick={() => editEmployee(employee)}
                          >
                            Edit
                          </button>

                          <button
                            className="toggle-button"
                            onClick={() => toggleStatus(employee.id)}
                          >
                            {employee.status
                              ? 'Deactivate'
                              : 'Activate'}
                          </button>

                          <button
                            className="delete-button"
                            onClick={() => deleteEmployee(employee.id)}
                          >
                            Delete
                          </button>

                        </div>
                      </td>

                    </tr>

                  ))}

                  {filteredEmployees.length === 0 && (
                    <tr>
                      <td colSpan="7" className="empty-state">
                        No employees found.
                      </td>
                    </tr>
                  )}

                </tbody>

              </table>

            </div>

          </section>
        )}

        {/* EMPLOYEE DETAILS */}
        {page === 'Employee Details' && selectedEmployee && (

          <section className="content-card details-card">

            <div className="section-header">

              <div>
                <h2>Employee Details</h2>
                <p>Complete employee information.</p>
              </div>

              <button
                className="secondary-button"
                onClick={showEmployees}
              >
                ✕ Close
              </button>

            </div>

            <div className="employee-profile">

              <div className="profile-avatar">
                {selectedEmployee.firstName[0]}
              </div>

              <div>
                <h2>
                  {selectedEmployee.firstName} {selectedEmployee.lastName}
                </h2>

                <p>{selectedEmployee.designation}</p>

                <strong>{selectedEmployee.id}</strong>
              </div>

            </div>

            <div className="details-grid">

              {[
                ['Employee ID', selectedEmployee.id],
                ['First Name', selectedEmployee.firstName],
                ['Last Name', selectedEmployee.lastName],
                ['Email', selectedEmployee.email],
                ['Mobile Number', selectedEmployee.mobile],
                ['Gender', selectedEmployee.gender],
                ['Date of Birth', selectedEmployee.dob],
                ['Department', selectedEmployee.department],
                ['Designation', selectedEmployee.designation],
                ['Salary', `₹${selectedEmployee.salary}`],
                ['Joining Date', selectedEmployee.joiningDate],
                ['Status', selectedEmployee.status ? 'Active' : 'Inactive'],
                ['Address', selectedEmployee.address]
              ].map(([label, value]) => (

                <div className="detail-item" key={label}>
                  <span>{label}</span>
                  <strong>{value || '-'}</strong>
                </div>

              ))}

            </div>

            <div className="form-actions">

              <button
                className="primary-button"
                onClick={() => editEmployee(selectedEmployee)}
              >
                Edit Employee
              </button>

              <button
                className="secondary-button"
                onClick={() => toggleStatus(selectedEmployee.id)}
              >
                {selectedEmployee.status ? 'Deactivate' : 'Activate'}
              </button>

            </div>

          </section>
        )}

        {/* FOOTER */}
        <footer className="footer">
          © 2027 Employee Management System. All rights reserved.
        </footer>

      </main>

    </div>
  );
}

export default App;
