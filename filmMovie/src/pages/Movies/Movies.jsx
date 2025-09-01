import styles from "./Movies.module.css";
import MovieWrapper from "../../components/MovieWrapper/MovieWrapper";
import Header from "../../components/Header/Header";

function Movies({ movies }) {
  return (
    <div>
      <Header />
      <MovieWrapper movies={movies} />
    </div>
  );
}

export default Movies;
