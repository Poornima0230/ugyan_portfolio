import styles from "./about.module.css";

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.top}>
        <span className={styles.label}>ABOUT UGYAN</span>

        <h2>Engineering digital products that create real business value.</h2>

        <p>
          Ugyan Tech Solutions specializes in web development, artificial
          intelligence, machine learning, and data-driven applications. We help
          organizations transform ideas into scalable digital solutions that
          drive growth and innovation.
        </p>
      </div>
    </section>
  );
}
