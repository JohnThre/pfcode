/**
 * Application-wide constants and configuration
 */
export const config = {
  // Base URL
  baseUrl: "https://jpfchang.org/pfcode",

  // GitHub
  github: {
    repoUrl: "https://github.com/JohnThre/pfcode",
    starsFormatted: {
      compact: "100K",
      full: "100,000",
    },
  },

  // Social links
  social: {
    twitter: "https://x.com/JohnThre",
    discord: "https://jpfchang.org/pfcode/discord",
  },

  // Static stats (used on landing page)
  stats: {
    contributors: "700",
    commits: "9,000",
    monthlyUsers: "2.5M",
  },
} as const
