import styles from "./cta.module.css";

export default function CTA() {
  return (
    <section className={styles.cta} id="cta">
      <span>LET&#39;S BUILD SOMETHING GREAT</span>

      <h2>Ready to transform your next idea into reality?</h2>

      <p>
        Partner with Ugyan Tech Solutions to create innovative digital products
        that drive measurable business results.
      </p>

      <button>
        <a href="#contact">Start a Project</a>
      </button>
    </section>
  );
}
