import React from "react";
import styles from "./Education.module.css";

export const Education = () => {
  const educationData = [
    {
      institution: "Tagum City College Science Technology Foundation Inc. (TCCSFI)",
      degree: "Bachelor of Science in Computer Science (BSCS)",
      duration: "2022 - Present",
      details: [
        "Specializing in Software Development, Mobile Application Design, and Database Systems.",
        "Developing hands-on skills in C programming, Java development, and Android applications.",
        "Maintaining active participation in academic computing projects and structural design activities."
      ]
    }
  ];

  return (
    <section className={styles.container} id="education">
      <h2 className={styles.title}>Education</h2>
      <div className={styles.content}>
        {educationData.map((edu, id) => {
          return (
            <div key={id} className={styles.educationCard}>
              <div className={styles.headerGroup}>
                <div className={styles.titleGroup}>
                  <h3 className={styles.degree}>{edu.degree}</h3>
                  <h4 className={styles.institution}>{edu.institution}</h4>
                </div>
                <span className={styles.duration}>{edu.duration}</span>
              </div>
              <ul className={styles.detailsList}>
                {edu.details.map((detail, index) => (
                  <li key={index} className={styles.detailItem}>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
};