import React from 'react';
import axios from 'axios';

function EnrollButton({ courseId, isEnrolled, onEnroll }) {
  const handleEnroll = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post(`http://localhost:8080/api/courses/enroll/${courseId}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      onEnroll(); // notify parent to update UI
    } catch (err) {
      console.error('Enrollment failed:', err);
      alert('Please login or try again.');
    }
  };

  return (
    <button disabled={isEnrolled} onClick={handleEnroll}>
      {isEnrolled ? 'Enrolled' : 'Enroll Now'}
    </button>
  );
}

export default EnrollButton;
