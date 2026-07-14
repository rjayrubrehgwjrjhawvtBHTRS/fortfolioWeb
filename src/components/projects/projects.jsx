import React from "react";
import styles from "./Projects.module.css";

export const Projects = () => {
  // Array holding blank placeholder data for your actual projects
  const sampleProjects = [
    {
      title: "Digital module system",
      description: "A digitalized learning module system that allow student to access pass and future lesson for all year levels ",
      skills: ["JavaScript", "Android Studio"],
     
    },
    {
      title: "AI detector alarm",
      description: "AI detection system that trigger an alarm sound when it saw a moving objects.",
      skills: ["Python", "YOLO"],
    },
    {
      title: "Coffe detection AI",
      description: "An AI  that detect and differentiate different coffe brands.",
      skills: ["Python", "YOLO"],

    }
  ];

  return (
    <section className={styles.container} id="projects">
      <h2 className={styles.title}>Projects</h2>
      <div className={styles.projects}>
        {sampleProjects.map((project, id) => {
          return (
            <div key={id} className={styles.card}>
              <div className={styles.imagePlaceholder}>
                <span>Project Preview</span>
              </div>
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.description}>{project.description}</p>
              <ul className={styles.skills}>
                {project.skills.map((skill, skillId) => (
                  <li key={skillId} className={styles.skill}>{skill}</li>
                ))}
              </ul>
              <div className={styles.links}>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};