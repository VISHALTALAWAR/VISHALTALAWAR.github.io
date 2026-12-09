import { about, techStack } from '../../data/about';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import TechIcon from '../../components/TechIcon/TechIcon';
import styles from './About.module.css';

function About() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className={styles.intro}>
        <div className={styles.heading}>
          <SectionHeading id="about-title" lines={['About', 'Me']} />
        </div>

        <span className={styles.divider} aria-hidden="true" />

        <div className={styles.text}>
          <p className={styles.lead}>{about.lead}</p>
          <p className={styles.body}>{about.body}</p>
        </div>

        {/* Small photo collage (placeholder until about-photo.jpg is added) */}
        <div className={styles.collage} aria-hidden="true">
          <span className={styles.ring} />
          <span className={`${styles.paper} ${styles.paperLight}`} />
          <span className={`${styles.paper} ${styles.paperOrange}`} />
          <div className={styles.photo} />
        </div>
      </div>

      {/* Technology strip */}
      <div className={styles.tech}>
        <h3 className={styles.techLabel}>What I work with</h3>
        <ul className={styles.techList}>
          {techStack.map(({ name, icon }) => (
            <li key={name} className={styles.techItem}>
              <TechIcon name={icon} className={styles.techIcon} />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default About;