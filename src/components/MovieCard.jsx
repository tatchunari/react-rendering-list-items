import movies from "../data/movies"

const MovieCard = () => {
  return (
    <div>
      <h1 style={{textAlign: 'center', margin: '30px 30px'}}>Movie List Section</h1>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        {movies.map((movie, index) => (
          <div
            key={index}
            style={{
              backgroundColor: 'white',
              width: '400px',     
              padding: '15px',              
              marginBottom: '20px',          
              borderRadius: '8px',           
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)', 
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'flex-start',
              }}
            >
              <img
                style={{
                  width: '102px',
                  height: '100px',
                  objectFit: 'cover',
                  marginTop: '20px',
                  borderRadius: '5px',
                }}
                src={movie.image}
                alt={movie.title}
              />
              <p
                style={{
                  marginLeft: '15px',
                  color: 'black',
                  fontWeight: 'bold',
                  lineHeight: '30px',
                  fontSize: '20px'
                }}
              >
                Title: {movie.title}
                <br />
                Year: {movie.year}
                <br />
                Runtime: {movie.runtime}
                <br />
                Genres:{" "}
                {movie.genres.map((genre, i) => (
                  <span
                    key={i}
                    style={{
                      display: 'inline-block',
                      backgroundColor: '#EAAC99',
                      color: '#333',
                      padding: '0px 8px',
                      borderRadius: '12px',
                      marginRight: '6px',
                      fontSize: '12px',
                      fontWeight: '500',
                    }}
                  >
                    {genre}
                  </span>
                ))}
                <br />
                IMDB Ratings: {movie.imdbRating}
                <br />
                IMDB Votes: {movie.imdbVotes}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieCard;
