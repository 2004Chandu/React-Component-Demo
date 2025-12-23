import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MyArray from './Components/MyArray'
import MyComponents from './Components/MyComponents'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <MyComponents />
    <MyArray />
    </>
  )
}

export default App
