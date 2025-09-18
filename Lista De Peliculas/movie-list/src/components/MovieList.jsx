import MovieCard from "./MovieCard";

export default function MovieList({movies}) {
    return <div className="">
        {movies.map((movie)=> (
            <MovieCard key={movie.id} name={movie.name} year={movie.year}/>
        ))}
    </div>
}