import { useState, useEffect } from "react";
import styles from "./Movie.module.css";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Header from "../../components/Header/Header";

function Movie() {
const [movie, setMovie] = useState([])

  const MOVIE_API_URL = "https://fakestoreapi.com/products";
  const params = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(MOVIE_API_URL + "/" + params.id)
      .then((res) => setMovie(res.data))
      .catch((error) => console.log(error));
  }, [params]);

  return (
    <div>
      <Header />
      <h1>Movie detail information</h1>
      <div className={styles.movieCard}>
        <h2>{movie.title}</h2>
        <img className={styles.movieImage} src={movie.image} alt={movie.title} />
        <p>{movie.description}</p>
        <p>Price: {movie.price} Eur</p>
        <button className={styles.btnBack} onClick={() => navigate(-1)}>Back</button>
      </div>
    </div>
  );
}

export default Movie;
