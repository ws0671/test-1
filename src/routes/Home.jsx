import { useEffect, useState } from "react";
import { API } from "../constants/api";
import MovieCard from "../components/MovieCard";

function Home() {
  const [loading, setLoading] = useState(true);
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const [movieRes, genreRes] = await Promise.all([
        fetch(API.MOVIES),
        fetch(API.GENRES),
      ]);
      const movieJson = await movieRes.json();
      const genreJson = await genreRes.json();

      setMovies(movieJson.results);
      setGenres(genreJson.genres);
      setLoading(false);
    };
    fetchData();
  }, []);

  const genreMap = Object.fromEntries(genres.map((g) => [g.id, g.name]));

  if (loading) return <div>Now Loading...</div>;
  return (
    <div>
      {movies?.map((movie) => {
        return (
          <div key={movie.id}>
            <MovieCard
              id={movie.id}
              key={movie.id}
              movie={movie}
              genreMap={genreMap}
            />
          </div>
        );
      })}
    </div>
  );
}

export default Home;
