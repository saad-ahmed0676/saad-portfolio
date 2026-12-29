"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import styles from "./Navbar.module.css";

const links = [
  ["home", "Home"],
  ["work", "Projects"],
  ["about", "About"],
  ["experience", "Experience"],
  ["coursework", "Coursework"],
];

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem("saad-theme", next);
  } catch {
    /* Private browsing */
  }
}

export default function Navbar() {
  const [current, setCurrent] = useState("home");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id)!);
    const update = () => {
      const atEnd =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 3;
      const visible = sections.filter(
        (section) => section.getBoundingClientRect().top <= innerHeight * 0.35,
      );
      setCurrent(atEnd ? "contact" : (visible.at(-1)?.id ?? "home"));
      header.current?.toggleAttribute("data-scrolled", scrollY > 12);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header className={styles.header} ref={header} data-open={open}>
      <div className={`shell ${styles.bar}`}>
        <a
          href="#home"
          className={styles.logo}
          aria-label="Saad Ahmed home"
          onClick={() => setOpen(false)}
        >
          <svg width="60" height="38" viewBox="0 0 66 38" aria-hidden="true">
            <path
              fill="currentColor"
              d="M34 3H14L3 15l4 7h14l-5 6H3l-3 7h19l12-14-4-6H13l5-5h12zM22 35 43 3h6l10 32h-8l-2-7H37l4-6h6l-2-9-14 22z"
            />
            <circle cx="63" cy="32" r="3" fill="var(--accent)" />
          </svg>
        </a>
        <div className={styles.controls}>
          <button type="button" onClick={toggleTheme} className={styles.theme}>
            <span>
              <Sun size={21} />
              <span>Switch to light mode</span>
            </span>
            <span>
              <Moon size={21} />
              <span>Switch to dark mode</span>
            </span>
          </button>
          <a
            href="#contact"
            className={`action ${styles.talk}`}
            aria-current={current === "contact" ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            Let’s talk <ArrowUpRight size={17} />
          </a>
          <button
            type="button"
            ref={toggle}
            className={styles.menu}
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="navigation"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="navigation" aria-label="Primary" className={styles.links}>
          {links.map(([id, name]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={current === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
