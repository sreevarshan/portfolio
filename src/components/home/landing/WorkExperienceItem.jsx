import React from "react";

const THEME_STYLES = {
  violet: {
    dotContainer:
      "bg-violet-100 dark:bg-violet-950 border-violet-500 text-violet-600 dark:text-violet-400",
    dot: "bg-violet-500",
    cardHover: "hover:border-violet-500/20 dark:hover:border-violet-500/30",
    accentText: "text-violet-600 dark:text-violet-400",
    badge:
      "bg-violet-50 dark:bg-violet-950/50 text-violet-600 dark:text-violet-400 border-violet-200/50 dark:border-violet-900/30",
    line: "bg-violet-500/30 dark:bg-violet-500/20",
  },
  indigo: {
    dotContainer:
      "bg-indigo-100 dark:bg-indigo-950 border-indigo-500 text-indigo-600 dark:text-indigo-400",
    dot: "bg-indigo-500",
    cardHover: "hover:border-indigo-500/20 dark:hover:border-indigo-500/30",
    accentText: "text-indigo-600 dark:text-indigo-400",
    badge:
      "bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 border-indigo-200/50 dark:border-indigo-900/30",
    line: "bg-indigo-500/30 dark:bg-indigo-500/20",
  },
  emerald: {
    dotContainer:
      "bg-emerald-100 dark:bg-emerald-950 border-emerald-500 text-emerald-600 dark:text-emerald-400",
    dot: "bg-emerald-500",
    cardHover: "hover:border-emerald-500/20 dark:hover:border-emerald-500/30",
    accentText: "text-emerald-600 dark:text-emerald-400",
    badge:
      "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border-emerald-200/50 dark:border-emerald-900/30",
    line: "bg-emerald-500/30 dark:bg-emerald-500/20",
  },
  sky: {
    dotContainer:
      "bg-sky-100 dark:bg-sky-950 border-sky-500 text-sky-600 dark:text-sky-400",
    dot: "bg-sky-500",
    cardHover: "hover:border-sky-500/20 dark:hover:border-sky-500/30",
    accentText: "text-sky-600 dark:text-sky-400",
    badge:
      "bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-400 border-sky-200/50 dark:border-sky-900/30",
    line: "bg-sky-500/30 dark:bg-sky-500/20",
  },
  amber: {
    dotContainer:
      "bg-amber-100 dark:bg-amber-950 border-amber-500 text-amber-600 dark:text-amber-400",
    dot: "bg-amber-500",
    cardHover: "hover:border-amber-500/20 dark:hover:border-amber-500/30",
    accentText: "text-amber-600 dark:text-amber-400",
    badge:
      "bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 border-amber-200/50 dark:border-amber-900/30",
    line: "bg-amber-500/30 dark:bg-amber-500/20",
  },
};

/**
 * Renders a single timeline entry for the work experience section.
 */
const WorkExperienceItem = ({
  period,
  company,
  role,
  icon,
  badge,
  highlights = [],
  color = "indigo",
  position = "start",
  isCurrent = false,
  prevColor = null,
  hasNext = false,
}) => {
  const theme = THEME_STYLES[color] ?? THEME_STYLES.indigo;
  const prevTheme = prevColor ? (THEME_STYLES[prevColor] ?? theme) : null;
  const isStart = position === "start";

  return (
    <li>
      {prevTheme && <hr className={prevTheme.line} />}

      <div className="timeline-middle z-10">
        <div
          className={`flex items-center justify-center w-8 h-8 rounded-full border-4 ${theme.dotContainer}`}
        >
          <span
            className={`w-2.5 h-2.5 rounded-full ${theme.dot} ${
              isCurrent ? "animate-pulse" : ""
            }`}
          />
        </div>
      </div>

      <div
        className={`${
          isStart ? "timeline-start md:text-end" : "timeline-end"
        } mb-12 w-full min-w-0`}
      >
        <div
          className={`inline-block w-full max-w-2xl p-4 sm:p-6 rounded-2xl bg-gray-50/50 dark:bg-gray-800/30 border border-gray-200/50 dark:border-gray-700/30 shadow-xs hover:shadow-md ${theme.cardHover} hover:-translate-y-1 transition-all duration-300 text-left ${
            isStart ? "md:text-right" : ""
          }`}
        >
          <time
            className={`font-mono italic text-sm font-bold block mb-1 ${theme.accentText}`}
          >
            {period}
          </time>
          <h3 className={`text-2xl font-extrabold ${theme.accentText}`}>
            {company}
          </h3>
          <h4 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-2">
            {role}
          </h4>

          <div
            className={`inline-flex max-w-full items-center gap-1.5 px-3 py-1.5 sm:py-1 rounded-xl sm:rounded-full text-xs font-semibold border mb-4 text-left ${theme.badge}`}
          >
            {icon && <span className="shrink-0 flex items-center">{icon}</span>}
            <span className="min-w-0 leading-snug">{badge}</span>
          </div>

          <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
            {highlights.map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {hasNext && <hr className={theme.line} />}
    </li>
  );
};

export default WorkExperienceItem;
