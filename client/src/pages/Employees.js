import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { employeeAPI } from '../api';
import './Employees.css';

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    employee_id: '',
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    date_of_birth: '',
    gender: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    aadhar_number: '',
    pan_number: '',
    bank_account_number: '',
    bank_name: '',
    ifsc_code: '',
    date_of_joining: '',
    designation: '',
    department: '',
    salary: '',
    epf_eligible: true,
    esi_eligible: true,
    epf_number: '',
    esi_number: '',
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await employeeAPI.getAll();
      setEmployees(response.data);
    } catch (err) {
      setError('Failed to load employees');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!formData.employee_id || !formData.first_name || !formData.last_name || !formData.date_of_joining) {
      setError('Please fill in all required fields (Employee ID, First Name, Last Name, Date of Joining)');
      return;
    }

    try {
      const dataToSend = {
        ...formData,
        salary: formData.salary ? parseFloat(formData.salary) : null,
      };
      
      if (editingId) {
        await employeeAPI.update(editingId, dataToSend);
      } else {
        await employeeAPI.create(dataToSend);
      }
      fetchEmployees();
      setShowModal(false);
      resetForm();
      setError('');
    } catch (err) {
      console.error('Error saving employee:', err);
      setError(err.response?.data?.error || 'Failed to save employee');
    }
  };

  const handleEdit = (employee) => {
    setFormData(employee);
    setEditingId(employee.id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to deactivate this employee?')) {
      try {
        await employeeAPI.delete(id);
        fetchEmployees();
      } catch (err) {
        setError('Failed to delete employee');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      employee_id: '',
      first_name: '',
      last_name: '',
      email: '',
      phone: '',
      date_of_birth: '',
      gender: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
      aadhar_number: '',
      pan_number: '',
      bank_account_number: '',
      bank_name: '',
      ifsc_code: '',
      date_of_joining: '',
      designation: '',
      department: '',
      salary: '',
      epf_eligible: true,
      esi_eligible: true,
      epf_number: '',
      esi_number: '',
    });
    setEditingId(null);
  };

  if (loading) {
    return <div className="container"><p>Loading employees...</p></div>;
  }

  return (
    <div className="container">
      <div className="page-header flex-between">
        <div>
          <h1>Employees</h1>
          <p>Manage your employee database</p>
        </div>
        <button className="btn btn-primary" onClick={() => { resetForm(); setShowModal(true); }}>
          <Plus size={18} /> Add Employee
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Designation</th>
              <th>Department</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center">No employees found</td>
              </tr>
            ) : (
              employees.map(emp => (
                <tr key={emp.id}>
                  <td>{emp.employee_id}</td>
                  <td>{emp.first_name} {emp.last_name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.designation}</td>
                  <td>{emp.department}</td>
                  <td>₹{emp.salary?.toLocaleString() || 'N/A'}</td>
                  <td>
                    <button className="btn-icon" onClick={() => handleEdit(emp)}>
                      <Edit2 size={16} />
                    </button>
                    <button className="btn-icon danger" onClick={() => handleDelete(emp.id)}>
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal active">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{editingId ? 'Edit Employee' : 'Add New Employee'}</h2>
              <button className="modal-close" onClick={() => { setShowModal(false); resetForm(); }}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Employee ID *</label>
                  <input type="text" name="employee_id" value={formData.employee_id} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>First Name *</label>
                  <input type="text" name="first_name" value={formData.first_name} onChange={handleChange} required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Last Name *</label>
                  <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Date of Birth</label>
                  <input type="date" name="date_of_birth" value={formData.date_of_birth} onChange={handleChange} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Gender</label>
                  <select name="gender" value={formData.gender} onChange={handleChange}>
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Date of Joining *</label>
                  <input type="date" name="date_of_joining" value={formData.date_of_joining} onChange={handleChange} required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Designation</label>
                  <input type="text" name="designation" value={formData.designation} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Department</label>
                  <input type="text" name="department" value={formData.department} onChange={handleChange} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Salary</label>
                  <input type="number" name="salary" value={formData.salary} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Aadhar Number</label>
                  <input type="text" name="aadhar_number" value={formData.aadhar_number} onChange={handleChange} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>PAN Number</label>
                  <input type="text" name="pan_number" value={formData.pan_number} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Bank Account Number</label>
                  <input type="text" name="bank_account_number" value={formData.bank_account_number} onChange={handleChange} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Bank Name</label>
                  <input type="text" name="bank_name" value={formData.bank_name} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>IFSC Code</label>
                  <input type="text" name="ifsc_code" value={formData.ifsc_code} onChange={handleChange} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>EPF Number</label>
                  <input type="text" name="epf_number" value={formData.epf_number} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>ESI Number</label>
                  <input type="text" name="esi_number" value={formData.esi_number} onChange={handleChange} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group checkbox">
                  <input type="checkbox" name="epf_eligible" checked={formData.epf_eligible} onChange={handleChange} />
                  <label>EPF Eligible</label>
                </div>
                <div className="form-group checkbox">
                  <input type="checkbox" name="esi_eligible" checked={formData.esi_eligible} onChange={handleChange} />
                  <label>ESI Eligible</label>
                </div>
              </div>

              <div className="form-group">
                <label>Address</label>
                <textarea name="address" value={formData.address} onChange={handleChange} rows="3"></textarea>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input type="text" name="city" value={formData.city} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>State</label>
                  <input type="text" name="state" value={formData.state} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Pincode</label>
                  <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} />
                </div>
              </div>

              <div className="flex">
                <button type="submit" className="btn btn-primary">Save Employee</button>
                <button type="button" className="btn btn-secondary" onClick={() => { setShowModal(false); resetForm(); }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Employees;
