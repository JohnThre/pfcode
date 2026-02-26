import { $ } from "bun"

export namespace Archive {
  export async function extractZip(zipPath: string, destDir: string) {
    await $`unzip -o -q ${zipPath} -d ${destDir}`.quiet()
  }
}
