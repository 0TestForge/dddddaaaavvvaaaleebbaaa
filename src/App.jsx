import { Routes, Route } from "react-router-dom"
import Layout from "./components/Layout"
import HomePage from "./pages/HomePage"
import ProjectsPage from "./pages/ProjectsPage"
import HobbyPage from "./pages/HobbyPage"
import HobbyDetailPage from "./pages/HobbyDetailPage"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="hobby" element={<HobbyPage />} />
        <Route path="hobby/:id" element={<HobbyDetailPage />} />
      </Route>
    </Routes>
  )
}
