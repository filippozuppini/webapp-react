import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DefaultLayout from './layout/DefaultLayout.jsx'
import Movies from './pages/Movies.jsx'

function App() {




  return (
    <BrowserRouter>
      <Routes>
        <Route  element={<DefaultLayout />}>
          <Route path="/" element={<Movies />} />
          <Route path="/movies/:id" element={<h1>Movie Details</h1>} />


        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
