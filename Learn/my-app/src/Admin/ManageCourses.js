import React, { useState } from 'react';
import './ManageCourses.css';

const ManageCourses = () => {
  const [courses, setCourses] = useState([
    { id: 1, title: 'Learn Java' },
    { id: 2, title: 'DSA with C++' },
  ]);
  const [newCourse, setNewCourse] = useState('');

  const addCourse = () => {
    if (newCourse.trim()) {
      setCourses([...courses, { id: Date.now(), title: newCourse }]);
      setNewCourse('');
    }
  };

  const deleteCourse = id => {
    setCourses(courses.filter(course => course.id !== id));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Manage Courses</h2>
      <input
        type="text"
        value={newCourse}
        onChange={e => setNewCourse(e.target.value)}
        placeholder="New course title"
      />
      <button onClick={addCourse} style={{ marginLeft: '10px' }}>Add</button>
      <ul>
        {courses.map(course => (
          <li key={course.id} style={{ marginBottom: '10px' }}>
            {course.title}
            <button onClick={() => deleteCourse(course.id)} style={{ marginLeft: '10px' }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ManageCourses;