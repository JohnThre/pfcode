// @refresh reload
import { createHandler, StartServer } from "@solidjs/start/server"
import { getRequestEvent } from "solid-js/web"

function detectLang(header: string | null | undefined) {
  if (!header) return "en"
  for (const item of header.split(",")) {
    const value = item.trim().split(";")[0]?.toLowerCase()
    if (!value) continue
    if (value.startsWith("zh")) {
      if (value.includes("hant") || value.includes("-tw") || value.includes("-hk") || value.includes("-mo")) {
        return "zh-Hant"
      }
      return "en"
    }
    if (value.startsWith("de")) return "de"
    if (value.startsWith("ja")) return "ja"
    if (value.startsWith("en")) return "en"
  }
  return "en"
}

export default createHandler(() => (
  <StartServer
    document={({ assets, children, scripts }) => {
      const event = getRequestEvent()
      const lang = detectLang(event?.request.headers.get("accept-language"))

      return (
        <html lang={lang}>
          <head>
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <title>OpenCode</title>
            <meta name="theme-color" content="#F8F7F7" />
            <meta name="theme-color" content="#131010" media="(prefers-color-scheme: dark)" />
            {assets}
          </head>
          <body class="antialiased overscroll-none text-12-regular">
            <div id="app">{children}</div>
            {scripts}
          </body>
        </html>
      )
    }}
  />
))
