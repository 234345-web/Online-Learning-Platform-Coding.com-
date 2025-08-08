import React from 'react';
import './About.css';
import team1 from '../assets/team/member1.jpg';
import team2 from '../assets/team/member2.jpg';
import team3 from '../assets/team/member3.jpg';

const teamMembers = [
  { id: 1, name: 'Alice Rossi', role: 'Founder & CEO', photo: team1, bio: 'Passionate about education technology.' },
  { id: 2, name: 'Bruno Bianchi', role: 'Chief Instructor', photo: team2, bio: 'Expert in web development and teaching.' },
  { id: 3, name: 'Clara Verdi', role: 'Product Manager', photo: team3, bio: 'Loves creating user‑centric learning experiences.' }
];

const stats = [
  { id: 1, label: 'Courses', value: '120+' },
  { id: 2, label: 'Learners', value: '10k+' },
  { id: 3, label: 'Certificates', value: '5k+' },
  { id: 4, label: 'Instructors', value: '15' }
];

const testimonials = [
  { id: 1, name: 'David Smith', course: 'Learn React', quote: 'This platform transformed my career!', photo: team1 },
  { id: 2, name: 'Emma Johnson', course: 'DSA with Java', quote: 'Clear explanations and hands‑on projects.', photo: team2 }
];

const About = () => (
  <div className="about-page">
    <section className="hero">
      <h1>𝓔𝓶𝓹𝓸𝔀𝓮𝓻𝓲𝓷𝓰 𝓛𝓲𝓯𝓮𝓵𝓸𝓷𝓰 𝓛𝓮𝓪𝓻𝓷𝓮𝓻𝓼 𝓦𝓸𝓻𝓵𝓭𝔀𝓲𝓭𝓮</h1>
      <p>𝓐𝓬𝓬𝓮𝓼𝓼𝓲𝓫𝓵𝓮, 𝓮𝓷𝓰𝓪𝓰𝓲𝓷𝓰, 𝓪𝓷𝓭 𝓲𝓷𝓭𝓾𝓼𝓽𝓻𝔂‑𝓻𝓮𝓵𝓮𝓿𝓪𝓷𝓽 𝓬𝓸𝓾𝓻𝓼𝓮𝓼 𝓪𝓽 𝔂𝓸𝓾𝓻 𝓯𝓲𝓷𝓰𝓮𝓻𝓽𝓲𝓹𝓼.</p>
    </section>

    <section className="mission-vision">
      <h2>Our Mission & Vision</h2>
      <p><strong>Mission:</strong> To deliver top‑quality online education that fits any schedule.</p>
      <p><strong>Vision:</strong> To build a global community of empowered, skilled learners.</p>
    </section>

    <section className="story">
      <h2>Our Story</h2>
      <p>Founded in 2024 by passionate educators and developers, Education.com started with the goal of making high-quality learning accessible to everyone, everywhere.</p>
    </section>

    <section className="values">
      <h2>Core Values</h2>
      <ul>
        <li><strong>Accessibility:</strong> Learning for everyone, everywhere.</li>
        <li><strong>Practicality:</strong> Real‑world projects and hands‑on labs.</li>
        <li><strong>Community:</strong> Collaborative forums and peer support.</li>
        <li><strong>Innovation:</strong> Constantly updating with the latest trends.</li>
      </ul>
    </section>

    <section className="team">
      <h2>Meet the Team</h2>
      <div className="team-grid">
        {teamMembers.map(member => (
          <div key={member.id} className="team-card">
            <img src={member.photo} alt={member.name} />
            <h3>{member.name}</h3>
            <p className="role">{member.role}</p>
            <p className="bio">{member.bio}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="stats">
      <h2>By the Numbers</h2>
      <div className="stats-grid">
        {stats.map(item => (
          <div key={item.id} className="stat-card">
            <h3>{item.value}</h3>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="testimonials">
      <h2>What Our Learners Say</h2>
      <div className="testimonials-grid">
        {testimonials.map(t => (
          <div key={t.id} className="testi-card">
            <img src={t.photo} alt={t.name} />
            <blockquote>“{t.quote}”</blockquote>
            <p><strong>{t.name}</strong>, {t.course}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="cta">
      <h2>Ready to Get Started?</h2>
      <button className="cta-btn">Browse Courses</button>
    </section>
  </div>
);
export default About;