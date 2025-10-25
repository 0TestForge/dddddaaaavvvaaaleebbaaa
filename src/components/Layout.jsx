import { Outlet, Link } from "react-router-dom"
import "./Layout.css"

export default function Layout() {
  return (
    <div className="layout">
      <nav className="navbar">
        <Link to="/" className="nav-link">
          Home
        </Link>
        <Link to="/projects" className="nav-link">
          Projects
        </Link>
        <Link to="/hobby" className="nav-link">
          Hobby
        </Link>
      </nav>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}
