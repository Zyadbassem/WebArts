import { useEffect, useState, type CSSProperties } from "react";

export default function Time({
  isDate,
  styleClass,
  styleSheet,
}: {
  isDate: boolean;
  styleClass: string;
  styleSheet: CSSProperties | undefined;
}) {
  const [currentTime, setCurrentTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  });

  const formatted = formatCustomTime(currentTime, isDate);

  return (
    <span className={styleClass} style={styleSheet ? styleSheet : undefined}>
      {formatted}
    </span>
  );
}

function formatCustomTime(date: Date, isDate: boolean) {
  // 1. Get Day of the Week (e.g., 'Thu')
  const dayOfWeek = date.toLocaleDateString("en-US", {
    weekday: "short",
  });

  // 2. Get Day of the Month (e.g., '6')
  const dayOfMonth = date.toLocaleDateString("en-US", {
    day: "numeric",
  });

  // 3. Get Month (e.g., 'Nov')
  const month = date.toLocaleDateString("en-US", {
    month: "short",
  });

  // 4. Get Time (e.g., '1:41 PM') and reformat
  const time = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  // Convert 'PM'/'AM' to lowercase ('pm'/'am')
  const formattedTime = time
    .replace(" AM", "am")
    .replace(" PM", "pm")
    .replace(" ", "");

  // 5. Combine all parts
  return isDate
    ? `${dayOfWeek} ${dayOfMonth} ${month} ${formattedTime}`
    : date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: false,
      });
}
