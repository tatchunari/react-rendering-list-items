import "./App.css";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        <h1>Movie List Section</h1>
        <div className="movie-grid">
          {movies.map((movie, index) => (
            <div key={index} className="movie-card">
              <img 
                src={movie.image} 
                alt={movie.title} 
                className="movie-image"
              />
              <div className="movie-info">
                <h2 className="movie-title">{movie.title}</h2>
                <p className="movie-year">Year: {movie.year}</p>
                <p className="movie-runtime">Runtime: {movie.runtime}</p>
                <div className="movie-genres">
                  <span>Genres: </span>
                  {movie.genres.map((genre, genreIndex) => (
                    <span key={genreIndex} className="genre-tag">
                      {genre}
                      {genreIndex < movie.genres.length - 1 ? " " : ""}
                    </span>
                  ))}
                </div>
                <p className="movie-rating">IMDB Rating: {movie.imdbRating}</p>
                <p className="movie-votes">IMDB Votes: {movie.imdbVotes}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
