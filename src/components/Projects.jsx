// Portfolio project showcase
function Projects() {

  const projects = [
    {
      number: "01",
      title: "CampusSheba",
      description:
        "A campus service and complaint management platform designed to help students access university services.",
      technologies: ["React", "JavaScript", "Node.js", "MySQL"],
      repoUrl: "https://github.com/ariful226/CampusSheba"
    },
    {
      number: "02",
      title: "Personal Portfolio",
      description:
        "A responsive personal portfolio website to showcase my skills, education and projects.",
      technologies: ["React", "CSS", "JavaScript"],
      repoUrl: "https://github.com/ariful226/portfolio_website"
    },
    {
      number: "03",
      title: "Programming Practice",
      description:
        "A collection of academic programming exercises and practice projects.",
      technologies: ["C", "C++", "Python"],
      repoUrl: ""
    }
  ];

  return (
    <section id="projects" className="section-container section">

      <div className="section-heading">
        <p>WHAT I HAVE WORKED ON</p>
        <h2>Featured <span>Projects</span></h2>
      </div>

      <div className="projects-grid">

        {projects.map((project) => (
          <div className="project-card" key={project.number}>

            <div className="project-top">
              <span className="project-number">{project.number}</span>

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-symbol"
                  aria-label={`View ${project.title} GitHub repository`}
                >
                  ↗
                </a>
              )}
            </div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tags">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;