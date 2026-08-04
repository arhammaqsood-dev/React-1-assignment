import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import myImg from "./assets/my-img.png";


function App() {
  return (
  <div>
<header class="navbar">
  <div class="container">
    <a href="#" class="logo">Arham <span>Maqsood</span></a>

    <nav>
      <ul class="nav-links">
        <li><a href="#" class="active">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Projects</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </nav>
  </div>
</header>

<div className='card'>
<div class="profile-card">
  <img src={myImg} alt="Arham MAqsood" />
    <h2>Arham Maqsood</h2>
    <p>Frontend Developer</p>
</div>
</div>

  </div>
  )
}

export default App
