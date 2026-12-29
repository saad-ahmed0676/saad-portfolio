import styles from "./About.module.css";

const specialties = [
  {
    title: "Web development",
    description:
      "I build responsive sites for local businesses with HTML, CSS, JavaScript and PHP. For interactive apps I use React, Next.js and SQL Server.",
    icon: <path d="M8 6 2 12l6 6m8-12 6 6-6 6M14 3l-4 18" />,
  },
  {
    title: "Games & systems",
    description:
      "I write games in C++ and x86 assembly, from collision detection in SFML to coordinating player and enemy turns across Linux processes.",
    icon: (
      <path d="M7 6h10c2 0 3 1.8 3.5 4l1.2 6.2c.5 2.7-2 4-3.7 2.1L15 15H9l-3 3.3c-1.7 1.9-4.2.6-3.7-2.1L3.5 10C4 7.8 5 6 7 6ZM6 10.5h4M8 8.5v4M15 11h.1m2-2h.1" />
    ),
  },
  {
    title: "AI & data analysis",
    description:
      "I use Python and SQL to explore data and test algorithms. In CityMind, I used a genetic algorithm to find ambulance locations that shorten the longest trip to a residential area.",
    icon: <path d="M3 3v18h18M7 17v-3m6 3v-6m6 6V8M7 9l5-4 3 1 5-4" />,
  },
  {
    title: "Technical writing & marketing",
    description:
      "I document software projects, write research reports and help businesses plan social media content.",
    icon: (
      <path d="M12 20h9M3 21l1-5L17 3a2.8 2.8 0 0 1 4 4L8 20l-5 1ZM14.5 5.5l4 4" />
    ),
  },
];

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className={`shell ${styles.layout}`}>
        <div>
          <p className="eyebrow">02 / Profile</p>
          <h2 className="section-title" id="about-title">
            About me
          </h2>
          <p className={styles.intro}>
            I study computer science at FAST-NUCES in Islamabad and build
            websites for local businesses.
          </p>
          <p className={styles.story}>
            I like turning ideas from class into things I can play with. For my
            operating systems course, I built a game where a scheduler watches
            each character’s stamina to decide who gets the next turn.
          </p>
        </div>
        <div className={styles.specialties}>
          {specialties.map(({ title, description, icon }, index) => (
            <details key={title} name="specialties" open={index === 0}>
              <summary>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {icon}
                </svg>
                {title}
                <span aria-hidden="true" className={styles.toggle} />
              </summary>
              <p>{description}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
