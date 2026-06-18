import { ArrowRight, ArrowUpRight } from "lucide-react";
import styles from "./home.module.css";
import GridBackground from "../GridBackground";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <GridBackground />

      <p className={styles.tagline}>SOFTWARE ENGINEERING STUDIO • BENGALURU</p>
      <h1 className={styles.heroTitle}>
        We build software
        <br />
        <span>enterprises</span>
        <br />
        trust.
      </h1>
      <p className={styles.heroDesc}>
        Ugyan Tech Solutions designs and engineers bespoke digital systems for
        businesses where precision, security and scale are non-negotiable.
      </p>
      <div className={styles.buttons}>
        <a href="#work">
          <button className={styles.primaryBtn}>
            View Case Studies <ArrowRight />
          </button>
        </a>
        <a href="#contact">
          <button className={styles.secondaryBtn}>
            Talk to us <ArrowUpRight />
          </button>
        </a>
      </div>
      <hr className="line" />

      <div className={styles.stats}>
        <div className={styles.stat}>
          <h2>20+</h2>
          <p>Projects Delivered</p>
        </div>

        <div className={styles.stat}>
          <h2>98%</h2>
          <p>Client Satisfaction</p>
        </div>

        <div className={styles.stat}>
          <h2>5+</h2>
          <p>Years Experience</p>
        </div>
      </div>
    </section>
  );
}
