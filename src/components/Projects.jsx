import React from 'react';
import './Projects.css';

const Projects = () => {
  const projectList = [
    {
      title: 'Enterprise CMS',
      description: 'A scalable content management system built with .NET Core and Angular, handling thousands of concurrent users with Azure SQL integration.',
      tech: ['.NET Core', 'Angular', 'Azure SQL'],
      link: '#'
    },
    {
      title: 'E-commerce Platform',
      description: 'High-performance e-commerce platform featuring real-time inventory synchronization, secure payment gateways, and a responsive shopping experience.',
      tech: ['C#', 'React', 'Redis', 'Stripe'],
      link: '#'
    },
    {
      title: 'Financial Dashboard',
      description: 'A secure financial analytics dashboard providing real-time insights with interactive charts and automated reporting tools.',
      tech: ['Angular', 'TypeScript', 'Chart.js', 'Web API'],
      link: '#'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title gradient-text">Some Things I've Built</h2>
        
        <div className="projects-grid">
          {projectList.map((project, index) => (
            <div className="project-card glass" key={index}>
              <div className="project-content">
                <div className="project-top">
                  <div className="folder-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="feather feather-folder"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
                  </div>
                  <div className="project-links">
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-external-link"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    </a>
                  </div>
                </div>
                <h3 className="project-title"><a href={project.link}>{project.title}</a></h3>
                <div className="project-description">
                  <p>{project.description}</p>
                </div>
              </div>
              <ul className="project-tech-list">
                {project.tech.map((techItem, i) => (
                  <li key={i}>{techItem}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
