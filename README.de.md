<p align="center">
  <a href="https://jpfchang.org/pfcode">
    <strong>pfcode</strong>
  </a>
</p>
<p align="center">Der Open-Source KI-Coding-Agent für Freiheit.</p>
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

### pfcode = Freiheit

pfcode ist ein terminalorientierter Coding-Agent zur Unterstützung von **Freiheit**:

- **Keine Web-App**: pfcode ist ein reines Terminal-CLI/TUI-Tool. Wir haben das Web-Dashboard entfernt.
- **Keine IDE-Erweiterungen**: Wir haben VS Code und Zed IDE-Erweiterungen entfernt. Verwenden Sie pfcode in Ihrem Terminal.
- **Begrenzte Plattformen**: Nur macOS (Homebrew), Ubuntu, Debian, Fedora und Guix.
- **Keine chinesischen KI-Modelle**: Alle KI-Anbieter aus dem chinesischen Festland werden explizit blockiert.
- **GPG-signiert**: Alle Releases werden mit Pengfan Changs GPG-Schlüssel (`9DDD9EC49DFE94CF`) signiert.

### Installation

```bash
# macOS (nur Homebrew)
brew install JohnThre/pfcode/pfcode

# GNU/Linux (nur Ubuntu, Debian, Fedora, Guix)
curl -fsSL https://raw.githubusercontent.com/JohnThre/pfcode/dev/install-linux | bash
```

> [!TIP]
> Entferne Versionen älter als 0.1.x vor der Installation.

#### Installationsverzeichnis

Das Installationsskript beachtet die folgende Prioritätsreihenfolge für den Installationspfad:

1. `$PFCODE_INSTALL_DIR` - Benutzerdefiniertes Installationsverzeichnis
2. `$XDG_BIN_DIR` - XDG Base Directory Specification-konformer Pfad
3. `$HOME/bin` - Standard-Binärverzeichnis des Users (falls vorhanden oder erstellbar)
4. `$HOME/.pfcode/bin` - Standard-Fallback

```bash
# Beispiele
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

pfcode enthält zwei eingebaute Agents, zwischen denen du mit der `Tab`-Taste wechseln kannst.

- **build** - Standard-Agent mit vollem Zugriff für Entwicklungsarbeit
- **plan** - Nur-Lese-Agent für Analyse und Code-Exploration
  - Verweigert Datei-Edits standardmäßig
  - Fragt vor dem Ausführen von bash-Befehlen nach
  - Ideal zum Erkunden unbekannter Codebases oder zum Planen von Änderungen

Außerdem ist ein **general**-Subagent für komplexe Suchen und mehrstufige Aufgaben enthalten.
Dieser wird intern genutzt und kann in Nachrichten mit `@general` aufgerufen werden.

Mehr dazu unter [Agents](https://jpfchang.org/pfcode/docs/agents).

### Dokumentation

Mehr Infos zur Konfiguration von pfcode findest du in unseren [**Docs**](https://jpfchang.org/pfcode/docs).

### Beitragen

Wenn du zu pfcode beitragen möchtest, lies bitte unsere [Contributing Docs](./CONTRIBUTING.md), bevor du einen Pull Request einreichst.

### Auf pfcode aufbauen

Wenn du an einem Projekt arbeitest, das mit pfcode zusammenhängt und "pfcode" als Teil seines Namens verwendet (z.B. "pfcode-dashboard" oder "pfcode-mobile"), füge bitte einen Hinweis in deine README ein, dass es nicht vom pfcode-Team gebaut wird und nicht in irgendeiner Weise mit uns verbunden ist.

### FAQ

#### Worin unterscheidet sich das von Claude Code?

In Bezug auf die Fähigkeiten ist es Claude Code sehr ähnlich. Hier sind die wichtigsten Unterschiede:

- 100% Open Source
- Nicht an einen Anbieter gekoppelt. Wir empfehlen die Modelle aus [provider documentation](https://jpfchang.org/pfcode/docs/providers); pfcode kann aber auch mit Claude, OpenAI, Google oder sogar lokalen Modellen genutzt werden. Mit der Weiterentwicklung der Modelle werden die Unterschiede kleiner und die Preise sinken, deshalb ist Provider-Unabhängigkeit wichtig.
- LSP-Unterstützung direkt nach dem Start
- Fokus auf TUI. pfcode wird von Neovim-Nutzern und den Machern von [terminal.shop](https://terminal.shop) gebaut; wir treiben die Grenzen dessen, was im Terminal möglich ist.
- Terminal-First-Architektur mit leistungsstarker TUI und CLI-Automatisierung.

---

**Tritt unserer Community bei** [Discord](https://jpfchang.org/pfcode/discord) | [X.com](https://x.com/JohnThre)

**Autor**: [Pengfan Chang](https://jpfchang.org/about) <cv@jpfchang.org>
**Lizenz**: MIT. Siehe [LICENSE](./LICENSE) für Upstream-Hinweise.
