import styles from "./contact.module.css";

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <span className={styles.label}>CONTACT</span>

      <h2>Let&#39;s discuss your next project.</h2>

      <p>Tell us about your idea and we&#39;ll get back to you shortly.</p>

      <form className={styles.form}>
        <input type="text" placeholder="Your Name" />

        <input type="email" placeholder="Email Address" />

        <textarea rows={6} placeholder="Tell us about your project..." />

        <button type="submit">Send Inquiry</button>
      </form>
    </section>
  );
}
