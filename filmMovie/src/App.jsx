import './App.css'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Movies from './pages/Movies/Movies'
import axios from 'axios'
import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { useEffect } from 'react'
import Page404 from './pages/Page404/Page404'
import Movie from './pages/Movie/Movie'

function App() {
const [movies, setMovies] = useState([])
const API_URL = 'https://fakestoreapi.com/products'


useEffect(() => {
  axios.get(API_URL)
  .then(res => setMovies(res.data))
  .catch(error => console.log(error))
}, [])


  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/movies' element={<Movies movies={movies} />} />
        <Route path='/movies/:id' element={<Movie />} />
        <Route path='*' element={<Page404 />} />
      </Routes>
    </div>
  )
}

export default App
