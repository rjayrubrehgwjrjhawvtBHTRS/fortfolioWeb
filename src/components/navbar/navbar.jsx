// src/components/navbar/navbar.jsx
import React, { useState } from "react";
import styles from "./navbar.module.css";

export const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className={styles.navbar}>
            {/* Updated with your name */}
            <a className={styles.title} href="/">R-jay G. Rubinos</a>
            <div className={styles.menu}>
                <a className={styles.menuBtn} onClick={() => setMenuOpen(!menuOpen)}>Menu</a>  
                <ul className={`${styles.menuItems} ${menuOpen && styles.menuOpen}`}
                    onClick={() => setMenuOpen(false)}>
                    <li><a href="#about">About</a></li>
                    <li><a href="#education">Education</a></li>
                    <li><a href="#projects">Projects</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </div>
        </nav>
    );
};