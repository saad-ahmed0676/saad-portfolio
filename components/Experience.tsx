"use client";

import { useState } from "react";
import { education, experience } from "@/lib/data";
import styles from "./Experience.module.css";

const courses = [
  {
    title: "RISC-V assembly",
    topics:
      "I studied five-stage pipelines, how forwarding resolves data hazards, and how caches fit into the memory hierarchy.",
    example: "add x3, x1, x2",
    steps: [
      {
        label: "IF",
        title: "Fetch",
        detail:
          "Read the ADD instruction at the address in the program counter.",
      },
      {
        label: "ID",
        title: "Decode",
        detail:
          "Identify the operation and read the values in registers x1 and x2.",
      },
      {
        label: "EX",
        title: "Execute",
        detail: "The arithmetic logic unit adds the two values together.",
      },
      {
        label: "MEM",
        title: "Memory",
        detail:
          "ADD passes the sum through this stage without accessing data memory.",
      },
      {
        label: "WB",
        title: "Write back",
        detail: "Write the sum into the destination register, x3.",
      },
    ],
  },
  {
    title: "Computer networks",
    topics:
      "I studied TCP/IP and practiced planning subnets with CIDR and VLSM, setting up VLANs, and comparing OSPF and RIP in Packet Tracer.",
    example: "Client → Server",
    steps: [
      {
        label: <path d="M-15-11h30v19h-30ZM-19 12h38" />,
        title: "Client",
        detail:
          "The server is outside the local subnet, so the client sends the packet to its default gateway.",
      },
      {
        label: <path d="M-16-10h32v20h-32Zm4 6h23l-4-4m5 12h-23l4 4" />,
        title: "Gateway",
        detail:
          "The gateway checks the destination IP against its routing table and chooses a next hop.",
      },
      {
        label: (
          <path d="M-10 0a10 10 0 0 1 20-2A8 8 0 1 1 11 13h-22A7 7 0 1 1-10 0Z" />
        ),
        title: "Transit network",
        detail:
          "Each router forwards the packet toward the destination and reduces its time to live by one.",
      },
      {
        label: <path d="M-16-10h32v20h-32Zm4 6h23l-4-4m5 12h-23l4 4" />,
        title: "Destination router",
        detail:
          "The router finds the server on a directly connected network and forwards the packet to it.",
      },
      {
        label: <path d="M-14-13h28v10h-28Zm0 16h28v10h-28ZM-9-8h2M-9 8h2" />,
        title: "Server",
        detail:
          "The server accepts the packet and passes its payload to the transport layer.",
      },
    ],
  },
];

function CourseTrace({ course }: { course: (typeof courses)[number] }) {
  const [step, setStep] = useState(0);
  const { title, topics, steps, example } = course;
  const current = steps[step];

  return (
    <article className={styles.course}>
      <h4>{title}</h4>
      <p>{topics}</p>
      <div className={styles.diagram}>
        <div className={styles.controls}>
          <code>{example}</code>
          <div>
            <span>
              {step + 1} / {steps.length}
            </span>
            {[-1, 1].map((direction) => (
              <button
                key={direction}
                type="button"
                aria-label={`${direction < 0 ? "Previous" : "Next"} step in ${title}`}
                onClick={() =>
                  setStep((n) => (n + direction + steps.length) % steps.length)
                }
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 9h13m-5-5 5 5-5 5"
                    transform={direction < 0 ? "rotate(180 9 9)" : undefined}
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            ))}
          </div>
        </div>
        <svg className={styles.trace} viewBox="0 0 440 90" aria-hidden="true">
          {steps.map(({ label, title }, index) => (
            <g
              key={title}
              transform={`translate(${36 + 92 * index} 45)`}
              className={index === step ? styles.active : undefined}
            >
              {index > 0 && <path d="M-56 0h17l-5-5m5 5-5 5" />}
              <rect x="-34" y="-28" width="68" height="56" rx="10" />
              {typeof label === "string" ? (
                <text textAnchor="middle" y="7">
                  {label}
                </text>
              ) : (
                label
              )}
            </g>
          ))}
        </svg>
        <p className={styles.caption} aria-live="polite" aria-atomic="true">
          <strong>{current.title}</strong>
          {current.detail}
        </p>
      </div>
    </article>
  );
}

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
        <h3 id="coursework">Coursework</h3>
        <div className={styles.courses}>
          {courses.map((course) => (
            <CourseTrace key={course.title} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
