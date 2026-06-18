import styles from "./process.module.css";

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "Understanding business goals, challenges and opportunities.",
  },
  {
    number: "02",
    title: "Strategy",
    description: "Creating a roadmap aligned with business objectives.",
  },
  {
    number: "03",
    title: "Design",
    description: "Crafting intuitive and user-focused experiences.",
  },
  {
    number: "04",
    title: "Development",
    description: "Building scalable and reliable digital solutions.",
  },
  {
    number: "05",
    title: "Launch",
    description: "Deploying products and ensuring a smooth rollout.",
  },
  {
    number: "06",
    title: "Support",
    description: "Continuous maintenance, monitoring and improvements.",
  },
];

export default function Process() {
  return (
    <section className={styles.process}>
      <span className={styles.label}>PROCESS</span>

      <h2>
        From idea
        <br />
        to impact.
      </h2>

      <div className={styles.steps}>
        {steps.map((step) => (
          <div key={step.number} className={styles.step}>
            <span className={styles.number}>{step.number}</span>

            <div>
              <h3>{step.title}</h3>

              <p>{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
