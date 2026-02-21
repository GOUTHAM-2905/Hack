import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Hero from './assets/Pages/Hero'
import Dashboard from './assets/Pages/Dashboard'
import './App.css'
import ContactDashboard from './assets/Pages/Dashboard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Hero />; */}
      <Dashboard/>
    </>
  )
}

export default App
