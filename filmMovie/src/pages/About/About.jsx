import styles from "./About.module.css";
import profile from '../../assets/images/profile.jpg'
import Header from "../../components/Header/Header";
import { useNavigate } from "react-router-dom";
function About() {

  const navigate = useNavigate();
  return (
    <div>
      <Header />
      <div className={styles.aboutContainer}>
        <div className={styles.textContainer}>
          <h1>About project author</h1>
          <p>
            Hello! My name is Anton Ždanovič, I'm 28 years old and currently a
            student in the Fasstrack program. I'm deeply passionate about
            technology and have made the decision to pursue a career in the IT
            field. Every day, I'm learning new skills and growing as a
            developer, with the goal of building a future where I can turn ideas
            into real digital solutions. I'm excited about the endless
            opportunities in tech and motivated to become part of this dynamic
            and ever-evolving industry.
          </p>
        </div>
        <div className={styles.imageContainer}>
          <img className={styles.image} src={profile} alt="Me" />
        </div>
      </div>
      <div className={styles.button}>
        <button className={styles.btnBack} onClick={() => navigate(-1)}>Go Back</button>
      </div>
    </div>
  );
}

export default About;
