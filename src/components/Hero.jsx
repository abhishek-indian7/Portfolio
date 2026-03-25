import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <p className="hero-subtitle">Hi, my name is</p>
          <h1 className="hero-title">Abhishek Pal.</h1>
          <h2 className="hero-title gradient-text">I build robust web applications.</h2>
          <p className="hero-description">
            I'm a <strong>Senior Full Stack Developer</strong> specializing in building (and occasionally designing) exceptional, secure, scalable, and high-performance electronic experiences using <strong>.NET Core, Angular, and Azure.</strong>
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">Check out my work!</a>
            <a href="#contact" className="btn btn-secondary glass">Contact Me</a>
          </div>
        </div>
        <div className="hero-image-wrapper animate-fade-in delay-200">
          <div className="hero-image-container">
            <div className="hero-shape">
              <img src="/Abhi.jpeg" alt="Abhishek Pal" className="hero-img" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
