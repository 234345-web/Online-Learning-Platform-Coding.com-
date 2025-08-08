import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AdminContactMessages.css'; // optional

function AdminContactMessages() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/api/contact')
      .then(res => setMessages(res.data))
      .catch(err => console.error('Error fetching messages', err));
  }, []);

  return (
    <div className="admin-contact-messages">
      <h2>Contact Messages</h2>
      {messages.length === 0 ? (
        <p>No messages found.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>
            {messages.map((msg) => (
              <tr key={msg.id}>
                <td>{msg.name}</td>
                <td>{msg.email}</td>
                <td>{msg.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminContactMessages;
