import { useState } from 'react'
import MovieList from './components/MovieList'
import MovieForm from './components/MoviesForm'
import './App.css'

function App() {
  const [movies, setMovies] = useState([{name: 'Titanic',year: '1998'}])
  const [showlista, setshowLista] = useState(false)
  const addMovies = (newMovie) => {
    setMovies([...movies, {...newMovie, id: movies.length + 1}])
  }

  return (
    <>
    <MovieForm onAdd={addMovies}/>
    <button onClick={() => setshowLista(!showlista)}>{showlista ? 'Mostrar' : 'Ocultar'}</button>
    {showlista && <MovieList movies={movies}/>}
    
    </>
  )
}

export default App