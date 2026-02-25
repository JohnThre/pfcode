function truthy(key: string) {
  const value = process.env[key]?.toLowerCase()
  return value === "true" || value === "1"
}

export namespace Flag {
  export const PFCODE_AUTO_SHARE = truthy("PFCODE_AUTO_SHARE")
  export const PFCODE_GIT_BASH_PATH = process.env["PFCODE_GIT_BASH_PATH"]
  export const PFCODE_CONFIG = process.env["PFCODE_CONFIG"]
  export declare const PFCODE_CONFIG_DIR: string | undefined
  export const PFCODE_CONFIG_CONTENT = process.env["PFCODE_CONFIG_CONTENT"]
  export const PFCODE_DISABLE_AUTOUPDATE = truthy("PFCODE_DISABLE_AUTOUPDATE")
  export const PFCODE_DISABLE_PRUNE = truthy("PFCODE_DISABLE_PRUNE")
  export const PFCODE_DISABLE_TERMINAL_TITLE = truthy("PFCODE_DISABLE_TERMINAL_TITLE")
  export const PFCODE_PERMISSION = process.env["PFCODE_PERMISSION"]
  export const PFCODE_DISABLE_DEFAULT_PLUGINS = truthy("PFCODE_DISABLE_DEFAULT_PLUGINS")
  export const PFCODE_DISABLE_LSP_DOWNLOAD = truthy("PFCODE_DISABLE_LSP_DOWNLOAD")
  export const PFCODE_ENABLE_EXPERIMENTAL_MODELS = truthy("PFCODE_ENABLE_EXPERIMENTAL_MODELS")
  export const PFCODE_DISABLE_AUTOCOMPACT = truthy("PFCODE_DISABLE_AUTOCOMPACT")
  export const PFCODE_DISABLE_MODELS_FETCH = truthy("PFCODE_DISABLE_MODELS_FETCH")
  export const PFCODE_DISABLE_CLAUDE_CODE = truthy("PFCODE_DISABLE_CLAUDE_CODE")
  export const PFCODE_DISABLE_CLAUDE_CODE_PROMPT =
    PFCODE_DISABLE_CLAUDE_CODE || truthy("PFCODE_DISABLE_CLAUDE_CODE_PROMPT")
  export const PFCODE_DISABLE_CLAUDE_CODE_SKILLS =
    PFCODE_DISABLE_CLAUDE_CODE || truthy("PFCODE_DISABLE_CLAUDE_CODE_SKILLS")
  export const PFCODE_DISABLE_EXTERNAL_SKILLS =
    PFCODE_DISABLE_CLAUDE_CODE_SKILLS || truthy("PFCODE_DISABLE_EXTERNAL_SKILLS")
  export declare const PFCODE_DISABLE_PROJECT_CONFIG: boolean
  export const PFCODE_FAKE_VCS = process.env["PFCODE_FAKE_VCS"]
  export declare const PFCODE_CLIENT: string
  export const PFCODE_SERVER_PASSWORD = process.env["PFCODE_SERVER_PASSWORD"]
  export const PFCODE_SERVER_USERNAME = process.env["PFCODE_SERVER_USERNAME"]
  export const PFCODE_ENABLE_QUESTION_TOOL = truthy("PFCODE_ENABLE_QUESTION_TOOL")

  // Experimental
  export const PFCODE_EXPERIMENTAL = truthy("PFCODE_EXPERIMENTAL")
  export const PFCODE_EXPERIMENTAL_FILEWATCHER = truthy("PFCODE_EXPERIMENTAL_FILEWATCHER")
  export const PFCODE_EXPERIMENTAL_DISABLE_FILEWATCHER = truthy("PFCODE_EXPERIMENTAL_DISABLE_FILEWATCHER")
  export const PFCODE_EXPERIMENTAL_ICON_DISCOVERY =
    PFCODE_EXPERIMENTAL || truthy("PFCODE_EXPERIMENTAL_ICON_DISCOVERY")

  const copy = process.env["PFCODE_EXPERIMENTAL_DISABLE_COPY_ON_SELECT"]
  export const PFCODE_EXPERIMENTAL_DISABLE_COPY_ON_SELECT =
    copy === undefined ? process.platform === "win32" : truthy("PFCODE_EXPERIMENTAL_DISABLE_COPY_ON_SELECT")
  export const PFCODE_ENABLE_EXA =
    truthy("PFCODE_ENABLE_EXA") || PFCODE_EXPERIMENTAL || truthy("PFCODE_EXPERIMENTAL_EXA")
  export const PFCODE_EXPERIMENTAL_BASH_DEFAULT_TIMEOUT_MS = number("PFCODE_EXPERIMENTAL_BASH_DEFAULT_TIMEOUT_MS")
  export const PFCODE_EXPERIMENTAL_OUTPUT_TOKEN_MAX = number("PFCODE_EXPERIMENTAL_OUTPUT_TOKEN_MAX")
  export const PFCODE_EXPERIMENTAL_OXFMT = PFCODE_EXPERIMENTAL || truthy("PFCODE_EXPERIMENTAL_OXFMT")
  export const PFCODE_EXPERIMENTAL_LSP_TY = truthy("PFCODE_EXPERIMENTAL_LSP_TY")
  export const PFCODE_EXPERIMENTAL_LSP_TOOL = PFCODE_EXPERIMENTAL || truthy("PFCODE_EXPERIMENTAL_LSP_TOOL")
  export const PFCODE_DISABLE_FILETIME_CHECK = truthy("PFCODE_DISABLE_FILETIME_CHECK")
  export const PFCODE_EXPERIMENTAL_PLAN_MODE = PFCODE_EXPERIMENTAL || truthy("PFCODE_EXPERIMENTAL_PLAN_MODE")
  export const PFCODE_EXPERIMENTAL_MARKDOWN = truthy("PFCODE_EXPERIMENTAL_MARKDOWN")
  export const PFCODE_MODELS_URL = process.env["PFCODE_MODELS_URL"]
  export const PFCODE_MODELS_PATH = process.env["PFCODE_MODELS_PATH"]

  function number(key: string) {
    const value = process.env[key]
    if (!value) return undefined
    const parsed = Number(value)
    return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined
  }
}

// Dynamic getter for PFCODE_DISABLE_PROJECT_CONFIG
// This must be evaluated at access time, not module load time,
// because external tooling may set this env var at runtime
Object.defineProperty(Flag, "PFCODE_DISABLE_PROJECT_CONFIG", {
  get() {
    return truthy("PFCODE_DISABLE_PROJECT_CONFIG")
  },
  enumerable: true,
  configurable: false,
})

// Dynamic getter for PFCODE_CONFIG_DIR
// This must be evaluated at access time, not module load time,
// because external tooling may set this env var at runtime
Object.defineProperty(Flag, "PFCODE_CONFIG_DIR", {
  get() {
    return process.env["PFCODE_CONFIG_DIR"]
  },
  enumerable: true,
  configurable: false,
})

// Dynamic getter for PFCODE_CLIENT
// This must be evaluated at access time, not module load time,
// because some commands override the client at runtime
Object.defineProperty(Flag, "PFCODE_CLIENT", {
  get() {
    return process.env["PFCODE_CLIENT"] ?? "cli"
  },
  enumerable: true,
  configurable: false,
})
