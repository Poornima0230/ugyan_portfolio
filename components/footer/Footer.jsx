import styles from "./footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div>
          <h3>UGYAN</h3>

          <p>
            Engineering digital solutions that help businesses innovate, scale
            and grow.
          </p>
        </div>

        <div>
          <h4>Navigation</h4>

          <ul>
            <li>
              <a href="#work">Work</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#services">Services</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        <div>
          <h4>Contact</h4>

          <ul>
            <li>
              {" "}
              <a href="mailto:support@ugyan.in">support@ugyan.in</a>
            </li>
            <li>
              <a href="tel:8088651951">+91 8088651951</a>
            </li>
            <li>
              6th Floor, Sigma Tech Park Gamma, Whitefield Main Rd, Bengaluru,
              Karnataka 560066
            </li>
          </ul>
        </div>

        <div>
          <h4>Social</h4>

          <ul>
            <li>LinkedIn</li>
            <li>Instagram</li>
            <li>GitHub</li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        © 2026 Ugyan Tech Solutions. All rights reserved.
      </div>
    </footer>
  );
}
