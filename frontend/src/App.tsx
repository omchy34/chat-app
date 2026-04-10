import { BrowserRouter, Routes, Route } from 'react-router-dom'
import WelcomePage from "./pages/WlcomePage"
import Login from './pages/Login'
import Feed from './pages/Feed'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/feed" element={<Feed />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App