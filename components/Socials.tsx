import { Mail } from "lucide-react";
import { githubProfile, profile } from "@/lib/data";

export default function Socials() {
  return (
    <div className="socials">
      <a
        href={githubProfile}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
      >
        <svg
          viewBox="0 0 24 24"
          width="23"
          height="23"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.42c.58.11.79-.25.79-.56v-2.14c-3.2.69-3.88-1.35-3.88-1.35-.52-1.34-1.28-1.69-1.28-1.69-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.16 1.18a11.03 11.03 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.58.23 2.75.11 3.04a4.44 4.44 0 0 1 1.19 3.08c0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.14c0 .31.21.67.8.55A11.5 11.5 0 0 0 12 .7Z" />
        </svg>
      </a>
      <a
        href={profile.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
      >
        <svg
          viewBox="0 0 24 24"
          width="23"
          height="23"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.6" />
          <circle
            cx="17.8"
            cy="6.3"
            r="1.2"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      </a>
      <a href={`mailto:${profile.email}`} aria-label="Email Saad">
        <Mail size={23} strokeWidth={1.8} />
      </a>
    </div>
  );
}
