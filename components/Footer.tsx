"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Copy, Check } from "lucide-react";
import { profile } from "@/lib/data";
import Socials from "./Socials";
import styles from "./Footer.module.css";

export default function Footer() {
  const [notice, setNotice] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setNotice("Email copied");
    } catch {
      setNotice("Select the address to copy it manually.");
    }
    setTimeout(() => setNotice(""), 3000);
  }

  return (
    <footer id="contact" className={`section ${styles.footer}`}>
      <div className="shell">
        <p className="eyebrow">04 / Contact</p>
        <h2 className="section-title">
          Let’s talk<span>.</span>
        </h2>
        <div className={styles.contact}>
          <a href={`mailto:${profile.email}`}>
            {profile.email}
            <ArrowUpRight />
          </a>
          <button type="button" onClick={copy} aria-label="Copy email address">
            {notice === "Email copied" ? (
              <Check size={19} />
            ) : (
              <Copy size={19} />
            )}
          </button>
        </div>
        <p role="status" className={styles.notice}>
          {notice}
        </p>
        <div className={styles.bottom}>
          <small>
            © {new Date().getFullYear()} {profile.name}
          </small>
          <Socials />
          <a href="#home">
            Back to top <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
