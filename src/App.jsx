import { NavLink, Route, Routes } from 'react-router-dom'
import './App.css'

function Header() {
  return (
    <header className="header">
      <div className="brand">Jarurat Care</div>
      <nav className="nav">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/patients">Patients</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  )
}

function Home() {
  return (
    <main className="container">
      <h1>Welcome to Jarurat Care</h1>
      <p>Manage patient records efficiently and securely.</p>
    </main>
  )
}

function About() {
  return (
    <main className="container">
      <h1>About</h1>
      <p>This demo app showcases a Patient Records Dashboard built with React.</p>
    </main>
  )
}

import Patients from './pages/Patients'

function App() {
  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/patients" element={<Patients />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  )
}

export default App
