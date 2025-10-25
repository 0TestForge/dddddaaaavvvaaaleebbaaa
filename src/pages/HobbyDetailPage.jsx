"use client"

import { useParams, Link } from "react-router-dom"
import "./HobbyDetailPage.css"

const hobbyDetails = {
  1: {
    name: "a",
    description:
      "abc",
  },
  2: {
    name: "b",
    description:
      "abc",
  },
  3: {
    name: "c",
    description:
      "abc",
  },
  4: {
    name: "d",
    description:
      "abc",
  },
}

export default function HobbyDetailPage() {
  const { id } = useParams()
  const hobby = hobbyDetails[id]

  if (!hobby) {
    return (
      <div className="hobby-detail-page">
        <h2>Hobby not found</h2>
        <Link to="/hobby" className="back-button">
          ← Back to Hobbies
        </Link>
      </div>
    )
  }

  return (
    <div className="hobby-detail-page">
      <Link to="/hobby" className="back-button">
        ← Back
      </Link>
      <div className="hobby-detail-content">
        <h1>{hobby.name}</h1>
        <p className="hobby-description">{hobby.description}</p>
      </div>
    </div>
  )
}
