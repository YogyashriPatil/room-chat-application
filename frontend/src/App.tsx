import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Input } from './components/Input'
import { Button } from './components/Button'

function App() {
    return <div>
      <h1>Chat Application through The room</h1>
      <div className='flex items-center gap-2'>
        <Input />
        <Button />
      </div>
    </div>
}

export default App
