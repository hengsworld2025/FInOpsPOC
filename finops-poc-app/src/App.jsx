import { Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from './pages/LandingPage/LandingPage.jsx'
import Tagging from './pages/Tagging/Tagging.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/tagging" element={<Tagging />} />

      {/* Redirect any unknown route back home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}