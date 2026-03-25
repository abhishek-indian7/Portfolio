import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title gradient-text">About Me</h2>
        
        <div className="about-content">
          <div className="about-text glass">
            <p>
              Hello! My name is Abhishek and I enjoy creating things that live on the internet. My interest in web development started back when I decided to build robust corporate enterprise solutions — turns out hacking together custom platforms taught me a lot about architecture and scalability!
            </p>
            <p>
              Fast-forward to today, and I've had the privilege of working as a Senior Full Stack Developer. My main focus these days is building secure, scalable, and high-performance web applications leveraging modern Microsoft technologies and front-end frameworks.
            </p>
            <p>Here are a few technologies I've been working with recently:</p>
            <ul className="skills-list">
              <li>.NET Core / C#</li>
              <li>Angular</li>
              <li>Microsoft Azure</li>
              <li>SQL Server</li>
              <li>TypeScript</li>
              <li>RESTful APIs</li>
            </ul>
          </div>
          
          <div className="about-image">
            <div className="image-frame">
              <img src="/Abhi.jpeg" alt="Abhishek Pal" className="profile-img" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
