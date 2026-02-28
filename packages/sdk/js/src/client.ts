export * from "./gen/types.gen.js"

import { createClient } from "./gen/client/client.gen.js"
import { type Config } from "./gen/client/types.gen.js"
import { OpencodeClient } from "./gen/sdk.gen.js"

export type PfcodeClientConfig = Config
export const PfcodeClient = OpencodeClient
/** @deprecated Use PfcodeClient */
export { OpencodeClient }
/** @deprecated Use PfcodeClientConfig */
export type OpencodeClientConfig = Config

export function createPfcodeClient(config?: Config & { directory?: string }) {
  if (!config?.fetch) {
    const customFetch: any = (req: any) => {
      // @ts-ignore
      req.timeout = false
      return fetch(req)
    }
    config = {
      ...config,
      fetch: customFetch,
    }
  }

  if (config?.directory) {
    config.headers = {
      ...config.headers,
      "x-pfcode-directory": encodeURIComponent(config.directory),
    }
  }

  const client = createClient(config)
  return new PfcodeClient({ client })
}

/** @deprecated Use createPfcodeClient */
export const createOpencodeClient = createPfcodeClient
