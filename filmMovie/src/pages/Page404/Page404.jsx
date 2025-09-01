import styles from "./Page404.module.css";
import { Link } from "react-router-dom";

function Page404() {
  return (
    <div className={styles.pageNotFound}>
      <Link className={styles.btnHome} to="/" >Go to Home</Link>
      <h1>Page not Found 404</h1>
    </div>
    
  )
}

export default Page404
