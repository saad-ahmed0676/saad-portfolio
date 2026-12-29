import { education, experience } from "@/lib/data";
import styles from "./Experience.module.css";

function Timeline({
  title,
  entries,
}: {
  title: string;
  entries: { period: string; title: string; place: string }[];
}) {
  return (
    <div>
      <h3>{title}</h3>
      <ul className={styles.timeline}>
        {entries.map((entry) => (
          <li key={entry.title}>
            <h4>{entry.title}</h4>
            <span>{entry.period}</span>
            <p>{entry.place}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="section"
      aria-labelledby="experience-title"
    >
      <div className={`shell ${styles.content}`}>
        <p className="eyebrow">03 / Background</p>
        <h2 className="section-title" id="experience-title">
          Experience
        </h2>
        <div className={styles.history}>
          <Timeline
            title="Work"
            entries={experience.map(({ role, org, period }) => ({
              title: role,
              place: org,
              period,
            }))}
          />
          <div>
            <Timeline
              title="Education"
              entries={education.map(({ degree, school, period }) => ({
                title: degree,
                place: school,
                period,
              }))}
            />
            <p className={styles.certificates}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="9" r="7" />
                <path d="M8 15 6 22l6-3 6 3-2-7" />
              </svg>
              Certificates in Python &amp; AI and Web Development
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
