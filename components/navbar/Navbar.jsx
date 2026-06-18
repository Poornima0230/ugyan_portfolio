"use client";
import styles from "./navbar.module.css";
import logo from "@/public/logo.png";
import logoText from "@/public/logoText.png";
import Image from "next/image";
import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.navScrolled : ""}`}>
      {/* <div className={styles.logo}>
        <Image src={logo} alt="ugyan Logo" fill priority />
      </div> */}

      <div className={styles.logo}>
        <Image src={logo} alt="Ugyan symbol" width={45} height={40} />

        <Image
          src={logoText}
          alt="Ugyan"
          width={100}
          height={20}
          className={styles.logoText}
        />
      </div>

      <div className={styles.desktopMenu}>
        <NavLinks />
      </div>

      <div className={styles.mobileOnly}>
        <MobileMenu />
      </div>
    </nav>
  );
}
