import { ArrowDown, Download, MapPin, Mouse } from "lucide-react";
import { profile } from "@/lib/data";
import LocalTime from "./LocalTime";
import Portrait from "./Portrait";
import Socials from "./Socials";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="home" aria-labelledby="intro">
      <div className={`shell ${styles.stage}`}>
        <div className={styles.copy}>
          <p className={styles.status}>
            <span />
            Available for work
          </p>
          <h1 id="intro">
            {profile.name}
            <span>.</span>
          </h1>
          <p className={styles.role}>
            Software Engineer<span aria-hidden="true">_</span>
          </p>
          <p className={styles.bio}>
            I build web apps, games and AI simulations. I study computer science
            at FAST-NUCES Islamabad.
          </p>
          <div className={styles.buttons}>
            <a href="#work" className="action solid">
              View projects <ArrowDown size={18} />
            </a>
            <a
              href={profile.resumeUrl}
              download="Saad_Ahmed_CV.pdf"
              className="action"
            >
              Download CV <Download size={17} />
            </a>
          </div>
        </div>
        <Portrait />
        <div className={styles.bottom}>
          <Socials />
          <a className={styles.scroll} href="#work">
            <Mouse size={20} strokeWidth={1.6} /> Scroll to explore
          </a>
          <div className={styles.location}>
            <MapPin size={16} />
            {profile.location}
            <LocalTime />
          </div>
        </div>
      </div>
    </section>
  );
}
