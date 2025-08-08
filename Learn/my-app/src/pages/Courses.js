import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Courses.css';

function Courses() {
  const [courses, setCourses] = useState([]);
  const [enrolledIds, setEnrolledIds] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const fetchCourses = useCallback(async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/courses');
      setCourses(res.data);
    } catch (err) {
      console.error('Error fetching courses', err);
    }
  }, []);

  const fetchEnrolledCourses = useCallback(async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/courses/my', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setEnrolledIds(res.data.map(c => c.id));
    } catch (err) {
      console.error('Error fetching enrolled courses', err);
    }
  }, [token]);

  useEffect(() => {
    fetchCourses();
    fetchEnrolledCourses();
  }, [fetchCourses, fetchEnrolledCourses]);

  const handleEnroll = async (courseId) => {
    try {
      await axios.post(
        'http://localhost:8080/api/courses/enroll',
        { courseId },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      navigate(`/courses/${courseId}`); // ✅ Redirect to Course Detail
    } catch (err) {
      console.error('Enrollment error', err);
    }
  };

  return (
    <div className="course-list">
      <h2>All Courses</h2>
      <div className="course-grid">
        {courses.map(course => (
          <div className="course-card" key={course.id}>
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            {enrolledIds.includes(course.id) ? (
  <button className="enrolled-btn" onClick={() => navigate(`/courses/${course.id}`)}>
    View Course
  </button>
) : (
  <button className="enroll-btn" onClick={() => handleEnroll(course.id)}>
    Enroll
  </button>
)}

          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;
