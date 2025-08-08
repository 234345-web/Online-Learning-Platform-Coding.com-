import React, { useEffect, useState } from 'react';
import './Home.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [enrolledCourses, setEnrolledCourses] = useState([]);
   const navigate = useNavigate();

  useEffect(() => {
    const fetchEnrolledCourses = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:8080/api/courses/my', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setEnrolledCourses(res.data);
      } catch (err) {
        console.error('Failed to fetch enrolled courses', err);
      }
    };

    fetchEnrolledCourses();
  }, []);

  return (
    <div className="home-container">
      <header className="hero-section">
        <h1>Welcome to Education.com</h1>
        <p>
          𝒴𝑜𝓊𝓇 𝓁𝑒𝒶𝓇𝓃𝒾𝓃𝑔 𝒿𝑜𝓊𝓇𝓃𝑒𝓎 𝓈𝓉𝒶𝓇𝓉𝓈 𝒽𝑒𝓇𝑒. 𝒞𝒽𝑜𝑜𝓈𝑒 𝒶 𝒸𝑜𝓊𝓇𝓈𝑒 𝒶𝓃𝒹 𝑔𝓇𝑜𝓌 𝓎𝑜𝓊𝓇 𝓈𝓀𝒾𝓁𝓁𝓈!
        </p>
      </header>

      <section className="courses-section">
        <h2>Enrolled Courses</h2>
        <div className="course-grid">
          {enrolledCourses.length > 0 ? (
            enrolledCourses.map((course) => (
              <div key={course.id} className="course-card">
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <button
                  className="go-btn"
                  onClick={() => navigate(`/courses/${course.id}`)}
                >
                  Go to Course
                </button>
              </div>
            ))
          ) : (
            <p style={{ textAlign: 'center', width: '100%' }}>You have not enrolled in any courses yet.</p>
          )}
        </div>
      </section>

      <div className="code-quote">
        <p className="quote-text">
          “<span>First, solve the problem.</span><br />
          Then, write the <span className="highlight">code</span>.”
        </p>
        <p className="quote-author">— John Johnson</p>
      </div>
    </div>
  );
};
export default Home;
