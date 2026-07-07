import { useState } from 'react'
import Names from './components/Names';

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Names />

    </>
  )
}

export default App
