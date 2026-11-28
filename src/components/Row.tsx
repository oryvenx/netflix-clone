import React from "react";
import "../styles/Row.css";

const Row = ({
  title,
  movies,
  large = false,
}: {
  title: string;
  movies: {
    movie_id: number;
    poster: string;
    backdrop_poster: string;
    title: string;
  }[];
  large?: boolean;
}) => {
  return (
    <div className="row">
      <div className="row_title">{title}</div>

      <div className="row_posters">
        {movies.map((movie) => (
          <img
            key={movie.movie_id}
            className={`row_poster${large ? " row_posterLarge" : ""}`}
            src={large ? movie.poster : movie.backdrop_poster}
            alt={movie.title}
          />
        ))}
      </div>
    </div>
  );
};

export default Row;
