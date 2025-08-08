import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './CourseDetail.css';

function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:8080/api/courses/${id}`)
      .then(res => setCourse(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!course) return <p>Loading course...</p>;

  // ✅ Auto-convert to embed URL if needed
  if (course.videoUrl.includes("watch?v=")) {
    const videoId = course.videoUrl.split("v=")[1].split("&")[0];
    course.videoUrl = `https://www.youtube.com/embed/${videoId}`;
  }

  return (
    <div className="course-detail">
      <h2>{course.title}</h2>
      <p>{course.description}</p>
      <div className="video-container">
        <iframe
          width="100%"
          height="400"
          src={course.videoUrl}
          title="YouTube video"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

export default CourseDetail;
