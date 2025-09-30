import { useTheme } from "next-themes";

export const AbstractPattern = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="relative h-full w-full overflow-hidden bg-primary/5 dark:bg-secondary/5">
      <svg className="absolute inset-0 h-[200%] w-[200%] -translate-x-1/4 -translate-y-1/4" viewBox="0 0 1600 1600">
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: isDark ? "rgba(147, 51, 234, 0.12)" : "rgba(147, 51, 234, 0.05)" }} />
            <stop offset="100%" style={{ stopColor: isDark ? "rgba(147, 51, 234, 0.08)" : "rgba(147, 51, 234, 0.12)" }} />
          </linearGradient>
          <pattern id="circles" width="100" height="100" patternUnits="userSpaceOnUse">
            <circle cx="50" cy="50" r="30" fill="url(#gradient)">
              <animate attributeName="r" values="30;34;30" dur="5s" repeatCount="indefinite" />
            </circle>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#circles)">
          <animateTransform attributeName="transform" type="rotate" from="0 800 800" to="360 800 800" dur="180s" repeatCount="indefinite" />
        </rect>
      </svg>
    </div>
  );
};