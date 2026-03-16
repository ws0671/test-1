import React from "react";
import { API } from "../constants/api";
import { Link } from "react-router";

function MovieCard({ id, movie, genreMap }) {
  return (
    <div>
      <img src={API.IMG + movie.poster_path} alt="" />
      <Link to={`/movie/${id}`}>{movie.title}</Link>
      <div>
        {movie?.genre_ids?.map((id) => (
          <span key={id}>{genreMap[id]}</span>
        ))}
        <div>{movie.overview}</div>
      </div>
    </div>
  );
}

export default MovieCard;
