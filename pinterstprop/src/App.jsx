
import React from 'react'
import Navbar from './Nav.jsx'
import Side from './Side.jsx'
import Middle from './Middle.jsx'
import './App.css'

const App = () => {
  return (
    <div className="app">
<link
  href="https://cdn.jsdelivr.net/npm/remixicon@4.9.0/fonts/remixicon.css"
  rel="stylesheet"
/>
      <Navbar />

      <div className="main-layout">
        <Side />
        <Middle />
      </div>

    </div>
  )
}

export default App
