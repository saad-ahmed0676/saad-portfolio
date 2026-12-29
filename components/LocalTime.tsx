"use client";

import { useEffect, useState } from "react";

const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Karachi",
  hour: "2-digit",
  minute: "2-digit",
});

export default function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const show = () => setTime(clock.format(new Date()));
    show();
    const timer = setInterval(show, 10000);
    return () => clearInterval(timer);
  }, []);
  return <span>{time}</span>;
}
