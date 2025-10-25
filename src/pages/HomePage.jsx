import "./HomePage.css"

export default function HomePage() {
  return (
    <div className="home-page">
      <div className="profile-section">
        <div className="avatar">
          <svg viewBox="0 0 100 100" className="stick-figure">
            <circle cx="50" cy="30" r="15" fill="none" stroke="#333" strokeWidth="2" />
            <line x1="50" y1="45" x2="50" y2="70" stroke="#333" strokeWidth="2" />
            <line x1="50" y1="55" x2="35" y2="65" stroke="#333" strokeWidth="2" />
            <line x1="50" y1="55" x2="65" y2="65" stroke="#333" strokeWidth="2" />
            <line x1="50" y1="70" x2="35" y2="85" stroke="#333" strokeWidth="2" />
            <line x1="50" y1="70" x2="65" y2="85" stroke="#333" strokeWidth="2" />
          </svg>
        </div>
        <div className="info">
          <h2>Random info about yourself</h2>
          <p>
            Hello! I'm a passionate developer who loves creating amazing web applications. I enjoy learning new
            technologies and building projects that solve real-world problems.
          </p>
        </div>
      </div>

      <div className="contact-section">
        <h3>Contact Info</h3>
        <div className="contact-links">
          <a href="https://github.com/0TestForge" target="_blank" rel="noopener noreferrer" className="contact-link">
            <span></span> GitHub
          </a>
          <a href="mailto:your.email@example.com" className="contact-link">
            <span></span> Email
          </a>
        </div>
      </div>
    </div>
  )
}
