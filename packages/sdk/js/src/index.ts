export * from "./client.js"
export * from "./server.js"

import { createPfcodeClient } from "./client.js"
import { createPfcodeServer } from "./server.js"
import type { ServerOptions } from "./server.js"

export async function createPfcode(options?: ServerOptions) {
  const server = await createPfcodeServer({
    ...options,
  })

  const client = createPfcodeClient({
    baseUrl: server.url,
  })

  return {
    client,
    server,
  }
}

/** @deprecated Use createPfcode */
export const createOpencode = createPfcode
