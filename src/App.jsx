import { useState } from "react"
import { moviesData } from "./moviesData";
import MovieList from "./MovieList";
import GenreFilter from "./GenreFilter";

export default function App(){

  const [movies,setMovies] = useState(moviesData);
  const [filterMovies,setFilterMovies] = useState(movies);

  function handleFilter(filterGenre){

    if(filterGenre === ''){
      setFilterMovies(movies);
    }else {
      setFilterMovies(() => (
       movies.filter((movie) => movie.genre === filterGenre)
    ))
    }
    
  }
  console.log("movies",movies);
  return(
    <div>
      <GenreFilter handleFilter={handleFilter}/>
      <hr />
      <MovieList movies={filterMovies}/>
      
    </div>
  )
}