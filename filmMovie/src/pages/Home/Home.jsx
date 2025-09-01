import styles from "./Home.module.css";
import Header from "../../components/Header/Header";
import { Link } from "react-router-dom";
import Movies from "../Movies/Movies";
import About from "../About/About";

function Home() {
  return (
    <div>
      <Header />
      <div className={styles.home}>
        <h1>Hey there, movie lover!</h1>
        <p>
          This is a place where film lovers can explore a
          wide selection of movies across various genres. Each movie comes with
          detailed information including its title, description, and price.
          Simply click on any movie to discover more about it and dive deeper
          into its content. Whether you're looking for something new to watch or
          just browsing, our platform makes it easy and enjoyable to explore the
          world of cinema.
        </p>
      </div>
      <div className={styles.links}>
        <Link to="/movies" element={<Movies />}>Movies List</Link>
        <Link to="/about" element={<About />}>About website author</Link> 
      </div>
      
    </div>
  );
}

export default Home;
