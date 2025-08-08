import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/admin/login');
  };

  return (
    <div className="admin-dashboard">
      <header>
        <h1>Welcome, Admin</h1>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <div className="admin-sections">
        <div className="card" onClick={() => navigate('/admin/users')}>
          <h2>Manage Users</h2>
          <p>Add, edit, or delete users.</p>
        </div>

        <div className="card" onClick={() => navigate('/admin/courses')}>
          <h2>Manage Courses</h2>
          <p>Create and update available courses.</p>
        </div>

        <div className="card">
          <h2>Reports</h2>
          <p>View statistics and system logs.</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;