import { useEffect, useState } from "react";

function formatIST() {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date()).toUpperCase();
  } catch {
    return "";
  }
}

export function LiveClock() {
  const [time, setTime] = useState(formatIST);

  useEffect(() => {
    const update = () => setTime(formatIST());
    const interval = window.setInterval(update, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  if (!time) return null;
  return (
    <span className="footer-clock" aria-label={`Local time in India: ${time}`}>
      <i aria-hidden="true" />
      <span>IST · {time}</span>
    </span>
  );
}
