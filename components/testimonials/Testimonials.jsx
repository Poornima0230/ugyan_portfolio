import styles from "./testimonials.module.css";

const testimonials = [
  {
    quote:
      "Professional, responsive, and committed to delivering quality solutions.",
    author: "GK Legal Firm",
  },
  {
    quote:
      "The team understood our requirements and transformed them into a modern digital platform.",
    author: "Kodai Charity",
  },
  {
    quote:
      "Excellent communication and execution throughout the project lifecycle.",
    author: "Spektrum Gems",
  },
];

export default function Testimonials() {
  return (
    <section className={styles.testimonials}>
      <span className={styles.label}>TESTIMONIALS</span>

      <h2>What our clients say.</h2>

      <div className={styles.grid}>
        {testimonials.map((item) => (
          <article key={item.author} className={styles.card}>
            <p>{item.quote}</p>

            <span>{item.author}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
