import styles from "./selectedWork.module.css";
import ProjectCard from "./ProjectCard";

import gklegal from "@/public/projects/gkLegal.png";
import spektrum from "@/public/projects/spektrum.png";
import kodai from "@/public/projects/kodai.png";
import janapriya from "@/public/projects/janapriya.png";
import sakal from "@/public/projects/sakal.png";
import vinutha from "@/public/projects/vinuthna.png";

export default function SelectedWork() {
  return (
    <section className={styles.selectedWork} id="work">
      <div className={styles.heading}>
        <span>SELECTED WORK</span>

        <h2>Real products built for real businesses.</h2>

        <p>
          We partner with ambitious organizations to design, build and scale
          digital experiences.
        </p>
      </div>

      <ProjectCard
        projectNumber="01"
        title="GK Legal Firm"
        category="Legal Services"
        image={gklegal}
        site="https://www.gklegalfirm.com/"
      />

      <hr className="line" />

      <ProjectCard
        projectNumber="02"
        title="Spektrum Gems"
        category="E-Commerce"
        image={spektrum}
        reverse
        site="https://spektrumgems.com/"
      />

      <hr className="line" />

      <ProjectCard
        projectNumber="03"
        title="Kodai Charity"
        category="NGO Platform"
        image={kodai}
        site="https://kodaicharity.in/"
      />

      <hr className="line" />

      <ProjectCard
        projectNumber="04"
        title="Janapriya"
        category="Educational Platform"
        image={janapriya}
        reverse
        site="https://janapriya.netlify.app/"
      />

      <hr className="line" />

      <ProjectCard
        projectNumber="05"
        title="Sakal"
        category="Community Platform"
        image={sakal}
        site="https://sakal.lovable.app/"
      />

      <hr className="line" />

      <ProjectCard
        projectNumber="06"
        title="Vinuthna Designers"
        category="Interior & Design"
        image={vinutha}
        reverse
        site="https://vinuthnadesigners.lovable.app/"
      />
    </section>
  );
}
