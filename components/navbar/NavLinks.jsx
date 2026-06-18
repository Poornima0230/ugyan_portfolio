import styles from "./navbar.module.css";

export default function NavLinks() {
  return (
    <nav className={styles.links}>
      <a href="#work">Work</a>
      <a href="#about">About</a>
      <a href="#services">Services</a>
      <a href="#contact">Contact</a>

      <a href="#cta">
        <button className={styles.ctaBtn}>Start a Project</button>
      </a>
    </nav>
  );
}
