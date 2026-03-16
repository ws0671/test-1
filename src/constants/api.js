const API_KEY = import.meta.env.VITE_API_KEY;

export const API = {
  MOVIES: `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`,
  GENRES: `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}`,
  IMG: "https://image.tmdb.org/t/p/w200",
};
