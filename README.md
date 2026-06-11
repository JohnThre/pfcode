<p align="center">
  <a href="https://jpfchang.org/pfcode">
    <strong>pfcode</strong>
  </a>
</p>
<p align="center">The open source AI coding agent for Freedom.</p>
<p align="center">
  <a href="https://jpfchang.org/pfcode/discord"><img alt="Discord" src="https://img.shields.io/discord/1391832426048651334?style=flat-square&label=discord" /></a>
  <a href="https://www.npmjs.com/package/pfcode-ai"><img alt="npm" src="https://img.shields.io/npm/v/pfcode-ai?style=flat-square" /></a>
  <a href="https://github.com/JohnThre/pfcode/actions/workflows/publish.yml"><img alt="Build status" src="https://img.shields.io/github/actions/workflow/status/JohnThre/pfcode/publish.yml?style=flat-square&branch=dev" /></a>
</p>

<p align="center">
  <a href="README.md">English</a> |
  <a href="README.zht.md">繁體中文</a> |
  <a href="README.de.md">Deutsch</a> |
  <a href="README.ja.md">日本語</a>
</p>

---

### pfcode = Freedom

pfcode is a terminal-first coding agent modified to support **Freedom**:

- **No Web App**: pfcode is a terminal-first CLI/TUI tool only. We removed the web dashboard.
- **No IDE Extensions**: We removed VS Code and Zed IDE extensions. Use pfcode in your terminal.
- **Limited Platforms**: macOS (Homebrew), Ubuntu, Debian, Fedora, and Guix only.
- **No Chinese Mainland AI**: All China-based models and providers are explicitly blocked.
- **GPG Signed**: All releases are signed with Pengfan Chang's GPG key (`9DDD9EC49DFE94CF`).

### Installation

```bash
# macOS (Homebrew only)
brew install JohnThre/pfcode/pfcode

# GNU/Linux (Ubuntu, Debian, Fedora, Guix only)
curl -fsSL https://raw.githubusercontent.com/JohnThre/pfcode/dev/install-linux | bash
```

> [!TIP]
> Remove versions older than 0.1.x before installing.

#### Installation Directory

The Linux install script respects the following priority order for the installation path:

1. `$PFCODE_INSTALL_DIR` - Custom installation directory
2. `$XDG_BIN_DIR` - XDG Base Directory Specification compliant path
3. `$HOME/bin` - Standard user binary directory (if it exists or can be created)
4. `$HOME/.pfcode/bin` - Default fallback

```bash
# Examples
PFCODE_INSTALL_DIR=/usr/local/bin curl -fsSL https://raw.githubusercontent.com/JohnThre/pfcode/dev/install-linux | bash
XDG_BIN_DIR=$HOME/.local/bin curl -fsSL https://raw.githubusercontent.com/JohnThre/pfcode/dev/install-linux | bash
```

#### Release Verification

All releases are signed with GPG key `9DDD9EC49DFE94CF`:

`Pengfan Chang <cv@jpfchang.org>`

```bash
gpg --keyserver keys.openpgp.org --recv-keys 9DDD9EC49DFE94CF
gpg --verify SHA256SUMS.asc SHA256SUMS
shasum -a 256 -c SHA256SUMS
```

### Agents

pfcode includes two built-in agents you can switch between with the `Tab` key.

- **build** - Default, full-access agent for development work
- **plan** - Read-only agent for analysis and code exploration
  - Denies file edits by default
  - Asks permission before running bash commands
  - Ideal for exploring unfamiliar codebases or planning changes

Also included is a **general** subagent for complex searches and multistep tasks.
This is used internally and can be invoked using `@general` in messages.

Learn more about [agents](https://jpfchang.org/pfcode/docs/agents).

### Documentation

For more info on how to configure pfcode, [**head over to our docs**](https://jpfchang.org/pfcode/docs).

### Contributing

If you're interested in contributing to pfcode, please read our [contributing docs](./CONTRIBUTING.md) before submitting a pull request.

### Building on pfcode

If you are working on a project that's related to pfcode and is using "pfcode" as part of its name, for example "pfcode-dashboard" or "pfcode-mobile", please add a note to your README to clarify that it is not built by the pfcode team and is not affiliated with us in any way.

### FAQ

#### How is this different from Claude Code?

It's very similar to Claude Code in terms of capability. Here are the key differences:

- 100% open source
- Not coupled to any provider. Although we recommend the models we provide through [provider documentation](https://jpfchang.org/pfcode/docs/providers), pfcode can be used with Claude, OpenAI, Google, or even local models. As models evolve, the gaps between them will close and pricing will drop, so being provider-agnostic is important.
- Out-of-the-box LSP support
- A focus on TUI. pfcode is built by neovim users and the creators of [terminal.shop](https://terminal.shop); we are going to push the limits of what's possible in the terminal.
- A terminal-first architecture with a powerful TUI and CLI automation.

#### What makes pfcode different?

1. **Terminal-First**: We removed the web dashboard and IDE extensions. pfcode is purely a CLI/TUI tool.
2. **Platform Limitations**: We only support macOS (Homebrew) and specific Linux distributions (Ubuntu, Debian, Fedora, Guix).
3. **AI Provider Restrictions**: We explicitly block all Chinese Mainland AI providers and models.
4. **Security**: All releases are GPG-signed by Pengfan Chang.
5. **Simplicity**: Fewer components means less attack surface and simpler codebase.

---

**Join our community** [Discord](https://jpfchang.org/pfcode/discord) | [X.com](https://x.com/JohnThre)

**Author**: [Pengfan Chang](https://jpfchang.org/about) <cv@jpfchang.org>
**License**: MIT. See [LICENSE](./LICENSE) for upstream notices.
