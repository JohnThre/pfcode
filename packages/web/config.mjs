const stage = process.env.SST_STAGE || "dev"

export default {
  url: stage === "production" ? "https://jpfchang.org/pfcode" : `https://${stage}.dev.jpfchang.org/pfcode`,
  console: stage === "production" ? "https://jpfchang.org/pfcode/auth" : `https://${stage}.dev.jpfchang.org/pfcode/auth`,
  email: "contact@jpfchang.org",
  socialCard: "https://social-cards.sst.dev",
  github: "https://github.com/JohnThre/pfcode",
  discord: "https://jpfchang.org/pfcode/discord",
  headerLinks: [
    { name: "app.header.home", url: "/" },
    { name: "app.header.docs", url: "/docs/" },
  ],
}
