"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import photo from "@/public/profile.jpg";
import styles from "./Hero.module.css";

// The clipping curve follows the portrait in a 1500 × 837 viewBox.
// Keeping it in the layout lets the original photo work on both backgrounds.
const silhouette =
  "M378 837 Q391 751 412 690 L465 580 Q474 544 494 535 Q505 496 540 490 L618 466 L620 450 Q603 447 611 416 Q615 398 638 398 L662 399 L662 382 Q638 384 632 353 L616 308 Q609 292 613 272 Q564 200 592 150 Q603 122 637 116 L663 99 Q709 78 765 89 Q851 107 870 215 L869 224 Q887 252 869 282 Q864 333 849 370 L849 378 Q890 373 902 390 Q910 403 914 419 Q942 434 946 454 Q988 457 1002 476 Q1025 498 1040 528 L1062 559 Q1120 716 1140 837 Z";

function Orbit({ front = false }: { front?: boolean }) {
  return (
    <svg
      className={styles.orbit}
      viewBox="0 0 900 900"
      fill="none"
      aria-hidden="true"
    >
      {!front && (
        <>
          <g stroke="currentColor" className={styles.dial}>
            <circle cx="450" cy="420" r="322" opacity=".38" />
            <circle
              cx="450"
              cy="420"
              r="341"
              strokeWidth="6"
              strokeDasharray="1 9.71"
              opacity=".5"
            />
            <circle cx="450" cy="420" r="382" opacity=".15" />
            <path d="M128 407v26m-13-13h26m615 0h32m-16-13v26M450 84v28m-15-14h30" />
            <circle cx="128" cy="420" r="4.5" fill="currentColor" />
            <circle cx="772" cy="420" r="5" fill="currentColor" />
          </g>
          <g stroke="currentColor" opacity=".46" transform="rotate(30 450 455)">
            <ellipse cx="450" cy="455" rx="422" ry="137" />
            <circle cx="28" cy="455" r="5" fill="currentColor" />
          </g>
        </>
      )}
      <g transform="rotate(-24 450 465)">
        <path
          d={
            front
              ? "M8 465 A442 145 0 0 0 892 465"
              : "M8 465 A442 145 0 0 1 892 465"
          }
          stroke="currentColor"
          strokeWidth="1.6"
          opacity={front ? 0.84 : 0.55}
        />
        {front && (
          <>
            <path
              d="M8 465 A442 145 0 0 0 892 465"
              stroke="currentColor"
              strokeWidth="3"
              pathLength="100"
              className={styles.trail}
            />
            <circle cx="152" cy="572" r="5" className={styles.star} />
            <circle cx="804" cy="552" r="7" className={styles.star} />
          </>
        )}
      </g>
    </svg>
  );
}

export default function Portrait() {
  const art = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = art.current!;
    const hero = layer.closest("section")!;
    const motion = matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const move = (event: PointerEvent) => {
      if (!motion.matches) return;
      layer.style.setProperty(
        "--x",
        `${(event.clientX / innerWidth - 0.5) * 20}px`,
      );
      layer.style.setProperty(
        "--y",
        `${(event.clientY / innerHeight - 0.5) * 18}px`,
      );
    };
    const reset = () => {
      layer.style.removeProperty("--x");
      layer.style.removeProperty("--y");
    };
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", reset);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <div ref={art} className={styles.art}>
      <Orbit />
      <svg className={styles.defs} width="0" height="0" aria-hidden="true">
        <defs>
          <clipPath id="portrait" clipPathUnits="objectBoundingBox">
            <path transform="scale(.000666667 .00119474)" d={silhouette} />
          </clipPath>
        </defs>
      </svg>
      <div className={styles.figure}>
        <Image
          src={photo}
          alt="Saad Ahmed"
          sizes="(max-width: 760px) 150vw, 95vw"
          preload
        />
      </div>
      <Orbit front />
    </div>
  );
}
