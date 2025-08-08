import React, { useState } from 'react';
import './ManageUser.css';

const ManageUsers = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
  ]);

  const deleteUser = id => {
    setUsers(users.filter(user => user.id !== id));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Manage Users</h2>
      <ul>
        {users.map(user => (
          <li key={user.id} style={{ marginBottom: '10px' }}>
            {user.name} ({user.email})
            <button onClick={() => deleteUser(user.id)} style={{ marginLeft: '10px' }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ManageUsers;