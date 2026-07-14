// src/components/Hero/Hero.jsx
import React from "react";
import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.titleContainer}>
        {/* The image is now placed FIRST */}
        <img 
          src={getImageUrl("me.png")}
          alt="R-jay G. Rubinos profile picture" 
          className={styles.heroImg} 
        />
        <h1 className={styles.title}>Hi, I'm R-jay G. Rubinos</h1>
      </div>

      <div className={styles.bioContainer}>
        <p className={styles.description}>
          I'm a 4th year BSCS college student at Tagum city college science technology foundation inc.
        </p>
        <a href="mailto:rjayrubinos00@email.com" className={styles.contactBtn}>
          Contact Me
        </a>
      </div>
      
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};