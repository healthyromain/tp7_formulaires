import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Button } from './components/button'
import { Counter } from './components/counter'
import { BookList } from './components/book-list'
import { Clock } from './components/clock/clock'

function App() {
  const [count, setCount] = useState(0)
  const [showClock, setShowClock] = useState(false)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>TP6 Découverte de React</h1>
      <div className="card">
        <button style={{background: "black", borderRadius: "15px", padding: "10px"}} onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>

        <Button />
        <Counter />
        <BookList />

        <button style={{background: "black", borderRadius: "15px", padding: "10px"}} onClick={() => setShowClock((prev) => !prev)}>
          {showClock ? "Cacher l'horloge" : "Afficher l'horloge"}
        </button>

        {showClock && <Clock />}
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App