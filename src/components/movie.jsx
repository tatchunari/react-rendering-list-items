import React from "react";
import movies from "../data/movies";
import "../App.css";

export default function Movie() {
  return (
    <section className="page-wrap">
      <h2 className="page-title">Movie List Section</h2>

      {movies.map((movie, index) => (
        <div key={index} className="movie-card">
          <img className="movie-picture" src={movie.image} alt={movie.title} />
          <div className="movie-info">
            <h3>Title: {movie.title}</h3>
            <p>Year: {movie.year}</p>
            <p>Runtime: {movie.runtime}</p>
            <p>
              Genres:{" "}
              {movie.genres.map((genre, i) => (
                <span key={i} className={"genre-badge"}>
                  {genre}
                </span>
              ))}
            </p>
            <p>IMDB Ratings: {movie.imdbRating}</p>
            <p>IMDB Votes: {movie.imdbVotes}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
