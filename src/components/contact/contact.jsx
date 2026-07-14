import React from "react";
import styles from "./Contact.module.css";

export const Contact = () => {
  return (
    <footer id="contact" className={styles.container}>
      <div className={styles.text}>
        <h2>Contact</h2>
        <p>Feel free to reach out for collaborations or inquiries!</p>
      </div>
      <ul className={styles.links}>
        <li className={styles.link}>
          {/* Replace with your actual email */}
          <a href="mailto:rjayrubinos00@email.com?subject=Portfolio%20Inquiry">rjayrubinos@email.com</a>
        </li>
        <li className={styles.link}>
          {/* Replace with your actual GitHub Profile link */}
          <a href="https://github.com/rjayrubrehgwjrjhawvtBHTRS" target="_blank" rel="noopener noreferrer">
            github.com/r-jay-rubinos
          </a>
        </li>
      </ul>
    </footer>
  );
};