"use client";

import Image from "next/image";
import { useState } from "react";
import { githubProfile } from "@/lib/data";
import { projectFilters, projects, type ProjectFilter } from "@/lib/projects";
import styles from "./Projects.module.css";

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
    >
      <path d="M3 13 13 3M3 3h10v10" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const { title, description, stack, repo, cover } = project;
  // Sonic is documented on the profile but has no public source repository.
  const path = repo ?? "saad-ahmed0676#-featured-projects";
  const action = repo ? "View code" : "GitHub profile";

  return (
    <article className={styles.card}>
      <div className={styles.cover}>
        <Image
          src={`/projects/${cover}.webp`}
          alt=""
          fill
          sizes="(min-width: 1440px) 400px, (min-width: 1000px) 28vw, (min-width: 680px) 44vw, 94vw"
        />
      </div>
      <div className={styles.body}>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className={styles.meta}>
          <ul className={styles.stack} aria-label="Technologies">
            {stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          <a
            className={styles.action}
            href={`${githubProfile}/${path}`}
            aria-label={`${action} — ${title} (opens in a new tab)`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {action} <Arrow />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const visible = projects.filter(
    (project) => filter === "All" || project.categories.includes(filter),
  );

  return (
    <section id="work" className="section" aria-labelledby="projects-title">
      <div className="shell">
        <div className={styles.header}>
          <div>
            <p className="eyebrow">01 / Work</p>
            <h2 id="projects-title" className="section-title">
              Projects
            </h2>
          </div>
          <div
            className={styles.filters}
            role="group"
            aria-label="Filter projects"
          >
            {projectFilters.map((category) => (
              <button
                type="button"
                key={category}
                aria-pressed={category === filter}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <p role="status" className={styles.status}>
          Showing {visible.length} of {projects.length} projects
        </p>
        <div className={styles.grid}>
          {visible.map((project) => (
            <ProjectCard key={project.cover} project={project} />
          ))}
          {filter === "All" && (
            <a
              href={`${githubProfile}?tab=repositories`}
              className={styles.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                aria-hidden="true"
                className={styles.branches}
                viewBox="0 0 240 88"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M0 44h240M36 44c22 0 22-32 44-32h46c22 0 22 32 44 32M66 44c22 0 22 32 44 32h34c22 0 22-32 44-32" />
                <circle cx="36" cy="44" r="5" />
                <circle cx="86" cy="12" r="5" />
                <circle cx="116" cy="44" r="5" />
                <circle cx="134" cy="76" r="5" />
                <circle cx="188" cy="44" r="5" />
              </svg>
              <span>
                Explore GitHub <Arrow />
              </span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
