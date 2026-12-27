const genres = [ "Drama", "Crime", "Action", "Fantasy", "Western", "Science Fiction", "Thriller", "War", "Animation"];

export default function GenreFilter({handleFilter}) {
    return(
        <div>
            <p>Filter By Genre</p>
            <button onClick={() => handleFilter("")}>All</button>
            {genres.map((genre) => (
                <button key={genre} onClick={() => handleFilter(genre)}>{genre}</button>
            ))}
        </div>
    )
}