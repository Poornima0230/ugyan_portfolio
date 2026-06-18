import styles from "./capabilities.module.css";

const capabilities = [
  {
    title: "Artificial Intelligence",
    description:
      "AI-powered solutions that automate workflows and improve business efficiency.",
  },
  {
    title: "Web Development",
    description:
      "Custom websites and web applications engineered for performance and scalability.",
  },
  {
    title: "Machine Learning",
    description:
      "Data-driven models that help organizations make smarter decisions.",
  },
  {
    title: "Data Science & Analytics",
    description: "Transforming complex data into actionable business insights.",
  },
  {
    title: "Cloud Solutions",
    description: "Reliable infrastructure and cloud-native architectures.",
  },
  {
    title: "Technical Consulting",
    description:
      "Strategic technology guidance for digital transformation initiatives.",
  },
];

export default function Capabilities() {
  return (
    <section className={styles.capabilities} id="services">
      <span className={styles.label}>CAPABILITIES</span>

      <h2>
        What we bring
        <br />
        to the table.
      </h2>

      <div className={styles.list}>
        {capabilities.map((item) => (
          <div key={item.title} className={styles.capability}>
            <h3>{item.title}</h3>

            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
