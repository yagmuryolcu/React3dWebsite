import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'

export default function PageContent() {
  return (
    <main className='w-full'>
      <Routes>
        <Route path='/' element={<Home />} />
      </Routes>
    </main>
  )
}