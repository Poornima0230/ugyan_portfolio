"use client";

import Image from "next/image";
import styles from "./selectedWork.module.css";
import { ArrowRight } from "lucide-react";

export default function ProjectCard({
  projectNumber,
  title,
  category,
  image,
  reverse = false,
  site,
}) {
  const handleVisit = () => {
    window.open(site, "_blank");
  };
  return (
    <div className={`${styles.project} ${reverse ? styles.reverse : ""}`}>
      <div className={styles.imageWrapper} onClick={handleVisit}>
        <Image src={image} alt={title} fill className={styles.projectImage} />
      </div>

      <div className={styles.content}>
        <span className={styles.projectNumber}>{projectNumber}</span>

        <h3>{title}</h3>

        <p>{category}</p>

        <button onClick={handleVisit}>
          View Project <ArrowRight />
        </button>
      </div>
    </div>
  );
}
