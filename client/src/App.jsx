import { useState } from 'react'
import { BrowserRouter , Routes , Route } from 'react-router-dom'
import Home from './pages/Home'
import CanvasPage from './pages/CanvasPage'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/canvas' element={<CanvasPage></CanvasPage>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
