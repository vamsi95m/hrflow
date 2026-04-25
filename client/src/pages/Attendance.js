import React, { useState, useEffect } from 'react';
import { Plus, Edit2 } from 'lucide-react';
import { attendanceAPI, employeeAPI } from '../api';
import './Attendance.css';

function Attendance() {
  const [attendance, setAttendance] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [formData, setFormData] = useState({
    employee_id: '',
    attendance_date: '',
    status: 'present',
    check_in_time: '',
    check_out_time: '',
    working_hours: '',
    notes: '',
  });

  useEffect(() => {
    fetchEmployees();
    fetchAttendance();
  }, [month, year]);

  const fetchEmployees = async () => {
    try {
      const response = await employeeAPI.getAll();
      setEmployees(response.data);
    } catch (err) {
      setError('Failed to load employees');
    }
  };

  const fetchAttendance = async () => {
    try {
      const response = await attendanceAPI.getAll({ month, year });
      setAttendance(response.data);
    } catch (err) {
      setError('Failed to load attendance');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await attendanceAPI.update(editingId, formData);
      } else {
        await attendanceAPI.create(formData);
      }
      fetchAttendance();
      setShowModal(false);
      resetForm();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save attendance');
    }
  };

  const handleEdit = (record) => {
    setFormData(record);
    setEditingId(record.id);
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      employee_id: '',
      attendance_date: '',
      status: 'present',
      check_in_time: '',
      check_out_time: '',
      working_hours: '',
      notes: '',
    });
    setEditingId(null);
  };

  const getEmployeeName = (id) => {
    const emp = employees.find(e => e.id === id);
    return emp ? `${emp.first_name} ${emp.last_name}` : 'Unknown';
  };

  const getStatusBadge = (status) => {
    const badges = {
      present: 'badge-success',
      absent: 'badge-danger',
      half_day: 'badge-warning',
      leave: 'badge-info',
    };
    return badges[status] || 'badge-info';
  };

  if (loading) {
    return <div className="container"><p>Loading attendance...</p></div>;
  }

  return (
    <div className="container">
      <div className="page-header flex-between">
        <div>
          <h1>Attendance</h1>
          <p>Manage employee attendance records</p>
        </div>
        <button className="btn btn-primary" onClick={() => { resetForm(); setShowModal(true); }}>
          <Plus size={18} /> Mark Attendance
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <div className="filter-row">
          <div className="form-group">
            <label>Month</label>
            <select value={month} onChange={(e) => setMonth(parseInt(e.target.value))}>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(m => (
                <option key={m} value={m}>{new Date(2024, m - 1).toLocaleString('default', { month: 'long' })}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Year</label>
            <select value={year} onChange={(e) => setYear(parseInt(e.target.value))}>
              {[2024, 2025, 2026].map(y => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Date</th>
              <th>Status</th>
              <th>Check In</th>
              <th>Check Out</th>
              <th>Hours</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {attendance.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center">No attendance records found</td>
              </tr>
            ) : (
              attendance.map(record => (
                <tr key={record.id}>
                  <td>{getEmployeeName(record.employee_id)}</td>
                  <td>{new Date(record.attendance_date).toLocaleDateString()}</td>
                  <td><span className={`badge ${getStatusBadge(record.status)}`}>{record.status}</span></td>
                  <td>{record.check_in_time ? new Date(record.check_in_time).toLocaleTimeString() : '-'}</td>
                  <td>{record.check_out_time ? new Date(record.check_out_time).toLocaleTimeString() : '-'}</td>
                  <td>{record.working_hours || '-'}</td>
                  <td>
                    <button className="btn-icon" onClick={() => handleEdit(record)}>
                      <Edit2 size={16} />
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
              <h2>{editingId ? 'Edit Attendance' : 'Mark Attendance'}</h2>
              <button className="modal-close" onClick={() => { setShowModal(false); resetForm(); }}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Employee *</label>
                <select name="employee_id" value={formData.employee_id} onChange={handleChange} required>
                  <option value="">Select Employee</option>
                  {employees.map(emp => (
                    <option key={emp.id} value={emp.id}>{emp.first_name} {emp.last_name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Date *</label>
                <input type="date" name="attendance_date" value={formData.attendance_date} onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label>Status *</label>
                <select name="status" value={formData.status} onChange={handleChange} required>
                  <option value="present">Present</option>
                  <option value="absent">Absent</option>
                  <option value="half_day">Half Day</option>
                  <option value="leave">Leave</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Check In Time</label>
                  <input type="datetime-local" name="check_in_time" value={formData.check_in_time} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Check Out Time</label>
                  <input type="datetime-local" name="check_out_time" value={formData.check_out_time} onChange={handleChange} />
                </div>
              </div>

              <div className="form-group">
                <label>Working Hours</label>
                <input type="number" name="working_hours" value={formData.working_hours} onChange={handleChange} step="0.5" />
              </div>

              <div className="form-group">
                <label>Notes</label>
                <textarea name="notes" value={formData.notes} onChange={handleChange} rows="3"></textarea>
              </div>

              <div className="flex">
                <button type="submit" className="btn btn-primary">Save Attendance</button>
                <button type="button" className="btn btn-secondary" onClick={() => { setShowModal(false); resetForm(); }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Attendance;
