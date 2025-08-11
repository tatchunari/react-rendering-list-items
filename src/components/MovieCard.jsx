import movies from "../data/movies";

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  card: {
    backgroundColor: 'white',
    width: '400px',
    padding: '15px',
    marginBottom: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  cardContent: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  image: {
    width: '102px',
    height: '100px',
    objectFit: 'cover',
    marginTop: '20px',
    borderRadius: '5px',
  },
  info: {
    marginLeft: '15px',
    color: 'black',
    fontWeight: 'bold',
    lineHeight: '30px',
    fontSize: '20px',
  },
  genreTag: {
    display: 'inline-block',
    backgroundColor: '#EAAC99',
    color: '#333',
    padding: '0px 8px',
    borderRadius: '12px',
    marginRight: '6px',
    fontSize: '12px',
    fontWeight: '500',
  },
};

const GenreTag = ({ genre }) => (
  <span style={styles.genreTag}>{genre}</span>
);

const MovieItem = ({ movie }) => (
  <div style={styles.card}>
    <div style={styles.cardContent}>
      <img style={styles.image} src={movie.image} alt={movie.title} />
      <p style={styles.info}>
        Title: {movie.title}
        <br />
        Year: {movie.year}
        <br />
        Runtime: {movie.runtime}
        <br />
        Genres: {movie.genres.map((genre, i) => (
          <GenreTag key={i} genre={genre} />
        ))}
        <br />
        IMDB Ratings: {movie.imdbRating}
        <br />
        IMDB Votes: {movie.imdbVotes}
      </p>
    </div>
  </div>
);

const MovieCard = () => {
  return (
    <div>
      <h1 style={{ textAlign: 'center', margin: '30px 30px' }}>
        Movie List Section
      </h1>
      <div style={styles.container}>
        {movies.map((movie, index) => (
          <MovieItem key={index} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default MovieCard;
