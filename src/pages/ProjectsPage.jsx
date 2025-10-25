import "./ProjectsPage.css"

const projects = [
  {
    id: 1,
    name: "Homework",
    description: "Project overview",
    github: "https://github.com/0TestForge/homawork",
  },
  {
    id: 2,
    name: "Shualeduri 2",
    description: "Project overview",
    github: "https://github.com/0TestForge/shualeduri-2",
  },
  {
    id: 3,
    name: "Homework 11",
    description: "Project overview",
    github: "https://github.com/0TestForge/homework11",
  },
]

export default function ProjectsPage() {
  return (
    <div className="projects-page">
      <h1>My Projects</h1>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-icon">
              <span>📱</span>
            </div>
            <div className="project-content">
              <h3>{project.name}</h3>
              <p className="project-overview">{project.description}</p>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-button">
                  GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
