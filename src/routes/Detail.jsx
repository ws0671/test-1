import { useEffect } from "react";
import { useParams } from "react-router";
const API_KEY = import.meta.env.VITE_API_KEY;
function Detail() {
  const { id } = useParams();

  console.log(id);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`,
      );
      const json = await response.json();
      console.log(json);
    };
    fetchData();
  }, []);

  return <h1>Detail</h1>;
}
export default Detail;
