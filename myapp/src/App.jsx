import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ProptDrillingDemo from './PropDrilling/PropDrillingDemo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ProptDrillingDemo/>
    </>
  )
}

export default App
