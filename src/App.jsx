import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import OwnerPage from './pages/OwnerPage'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/owner" element={<OwnerPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
