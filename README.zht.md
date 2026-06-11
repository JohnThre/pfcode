<p align="center">
  <a href="https://jpfchang.org/pfcode">
    <strong>pfcode</strong>
  </a>
</p>
<p align="center">開源的 AI Coding Agent - 自由至上。</p>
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

### pfcode = 自由

pfcode 是支援**自由**的終端機優先 coding agent：

- **無 Web 應用**：pfcode 僅提供終端機 CLI/TUI 工具，我們移除了網頁儀表板。
- **無 IDE 擴充套件**：我們移除了 VS Code 和 Zed IDE 擴充套件，請在終端機中使用 pfcode。
- **有限平台**：僅支援 macOS (Homebrew)、Ubuntu、Debian、Fedora、Guix。
- **無中國大陸 AI**：明確封鎖所有中國境內的模型和服務提供商。
- **GPG 簽署**：所有版本均由 Pengfan Chang 的 GPG 金鑰 (`9DDD9EC49DFE94CF`) 簽署。

### 安裝

```bash
# macOS (Homebrew only)
brew install JohnThre/pfcode/pfcode

# GNU/Linux (Ubuntu, Debian, Fedora, Guix only)
curl -fsSL https://raw.githubusercontent.com/JohnThre/pfcode/dev/install-linux | bash
```

> [!TIP]
> 安裝前請先移除 0.1.x 以前的舊版本。

#### 安裝目錄

安裝腳本會依據以下優先順序決定安裝路徑：

1. `$PFCODE_INSTALL_DIR` - 自定義安裝目錄
2. `$XDG_BIN_DIR` - 符合 XDG 基礎目錄規範的路徑
3. `$HOME/bin` - 標準使用者執行檔目錄 (若存在或可建立)
4. `$HOME/.pfcode/bin` - 預設備用路徑

```bash
# 範例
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

pfcode 內建了兩種 Agent，您可以使用 `Tab` 鍵快速切換。

- **build** - 預設模式，具備完整權限的 Agent，適用於開發工作。
- **plan** - 唯讀模式，適用於程式碼分析與探索。
  - 預設禁止修改檔案。
  - 執行 bash 指令前會詢問權限。
  - 非常適合用來探索陌生的程式碼庫或規劃變更。

此外，pfcode 還包含一個 **general** 子 Agent，用於處理複雜搜尋與多步驟任務。此 Agent 供系統內部使用，亦可透過在訊息中輸入 `@general` 來呼叫。

了解更多關於 [Agents](https://jpfchang.org/pfcode/docs/agents) 的資訊。

### 線上文件

關於如何設定 pfcode 的詳細資訊，請參閱我們的 [**官方文件**](https://jpfchang.org/pfcode/docs)。

### 參與貢獻

如果您有興趣參與 pfcode 的開發，請在提交 Pull Request 前先閱讀我們的 [貢獻指南 (Contributing Docs)](./CONTRIBUTING.md)。

### 基於 pfcode 進行開發

如果您正在開發與 pfcode 相關的專案，並在名稱中使用了 "pfcode"（例如 "pfcode-dashboard" 或 "pfcode-mobile"），請在您的 README 中加入聲明，說明該專案並非由 pfcode 團隊開發，且與我們沒有任何隸屬關係。

### 常見問題 (FAQ)

#### 這跟 Claude Code 有什麼不同？

在功能面上與 Claude Code 非常相似。以下是關鍵差異：

- 100% 開源。
- 不綁定特定的服務提供商。雖然我們推薦使用透過 [provider documentation](https://jpfchang.org/pfcode/docs/providers) 提供的模型，但 pfcode 也可搭配 Claude、OpenAI、Google 甚至本地模型使用。隨著模型不斷演進，彼此間的差距會縮小且價格會下降，因此具備「不限廠商 (provider-agnostic)」的特性至關重要。
- 內建 LSP (語言伺服器協定) 支援。
- 專注於終端機介面 (TUI)。pfcode 由 Neovim 愛好者與 [terminal.shop](https://terminal.shop) 的創作者打造。我們將不斷挑戰終端機介面的極限。
- 以終端機為核心的架構，提供強大的 TUI 與 CLI 自動化能力。

---

**加入我們的社群** [Discord](https://jpfchang.org/pfcode/discord) | [X.com](https://x.com/JohnThre)

**作者**: [Pengfan Chang](https://jpfchang.org/about) <cv@jpfchang.org>
**授權**: MIT。上游通知請參閱 [LICENSE](./LICENSE)。
