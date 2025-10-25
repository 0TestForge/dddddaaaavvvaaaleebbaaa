import { Link } from "react-router-dom"
import "./HobbyPage.css"

const hobbies = [
  { id: 1, name: "123", },
  { id: 2, name: "123", },
  { id: 3, name: "123", },
  { id: 4, name: "123", },
]

export default function HobbyPage() {
  return (
    <div className="hobby-page">
      <h1>My Hobbies</h1>
      <div className="hobbies-grid">
        {hobbies.map((hobby) => (
          <div key={hobby.id} className="hobby-card">
            <h3>{hobby.name}</h3>
            <Link to={`/hobby/${hobby.id}`} className="show-more-button">
              Show More
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
