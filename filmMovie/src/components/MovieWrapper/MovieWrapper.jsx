import styles from "./MovieWrapper.module.css";
import { useNavigate } from "react-router-dom";

function MovieWrapper({ movies }) {

  const navigate = useNavigate();

  return (
    <div>
      <h1>Movie List</h1>
      <div className={styles.mainContainer}>
        {movies.map((movie) => (
          <div onClick={() => navigate(`/movies/${movie.id}`)} className={styles.card} key={movie.id}>
            <h4>{movie.title}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieWrapper;
