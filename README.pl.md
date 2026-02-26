<p align="center">
  <a href="https://jpfchang.org/pfcode">
    <picture>
      <source srcset="packages/console/app/src/asset/logo-ornate-dark.svg" media="(prefers-color-scheme: dark)">
      <source srcset="packages/console/app/src/asset/logo-ornate-light.svg" media="(prefers-color-scheme: light)">
      <img src="packages/console/app/src/asset/logo-ornate-light.svg" alt="pfcode logo">
    </picture>
  </a>
</p>
<p align="center">Otwartoźródłowy agent kodujący AI.</p>
<p align="center">
  <a href="https://jpfchang.org/pfcode/discord"><img alt="Discord" src="https://img.shields.io/discord/1391832426048651334?style=flat-square&label=discord" /></a>
  <a href="https://www.npmjs.com/package/pfcode-ai"><img alt="npm" src="https://img.shields.io/npm/v/pfcode-ai?style=flat-square" /></a>
  <a href="https://github.com/JohnThre/pfcode/actions/workflows/publish.yml"><img alt="Build status" src="https://img.shields.io/github/actions/workflow/status/JohnThre/pfcode/publish.yml?style=flat-square&branch=dev" /></a>
</p>

<p align="center">
  <a href="README.md">English</a> |
  <a href="README.zh.md">简体中文</a> |
  <a href="README.zht.md">繁體中文</a> |
  <a href="README.ko.md">한국어</a> |
  <a href="README.de.md">Deutsch</a> |
  <a href="README.es.md">Español</a> |
  <a href="README.fr.md">Français</a> |
  <a href="README.it.md">Italiano</a> |
  <a href="README.da.md">Dansk</a> |
  <a href="README.ja.md">日本語</a> |
  <a href="README.pl.md">Polski</a> |
  <a href="README.ru.md">Русский</a> |
  <a href="README.ar.md">العربية</a> |
  <a href="README.no.md">Norsk</a> |
  <a href="README.br.md">Português (Brasil)</a> |
  <a href="README.th.md">ไทย</a> |
  <a href="README.tr.md">Türkçe</a> |
  <a href="README.uk.md">Українська</a> |
  <a href="README.bn.md">বাংলা</a>
</p>

[![pfcode Terminal UI](packages/web/src/assets/lander/screenshot.png)](https://jpfchang.org/pfcode)

---

### Instalacja

```bash
# YOLO
curl -fsSL https://raw.githubusercontent.com/JohnThre/pfcode/dev/install-linux | bash

# Menedżery pakietów
brew install JohnThre/pfcode/pfcode # macOS only
```

> [!TIP]
> Przed instalacją usuń wersje starsze niż 0.1.x.

Skrypt instalacyjny stosuje następujący priorytet wyboru ścieżki instalacji:

1. `$PFCODE_INSTALL_DIR` - Własny katalog instalacji
2. `$XDG_BIN_DIR` - Ścieżka zgodna ze specyfikacją XDG Base Directory
3. `$HOME/bin` - Standardowy katalog binarny użytkownika (jeśli istnieje lub można go utworzyć)
4. `$HOME/.opencode/bin` - Domyślny fallback

```bash
# Przykłady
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

pfcode zawiera dwóch wbudowanych agentów, między którymi możesz przełączać się klawiszem `Tab`.

- **build** - Domyślny agent z pełnym dostępem do pracy developerskiej
- **plan** - Agent tylko do odczytu do analizy i eksploracji kodu
  - Domyślnie odmawia edycji plików
  - Pyta o zgodę przed uruchomieniem komend bash
  - Idealny do poznawania nieznanych baz kodu lub planowania zmian

Dodatkowo jest subagent **general** do złożonych wyszukiwań i wieloetapowych zadań.
Jest używany wewnętrznie i można go wywołać w wiadomościach przez `@general`.

Dowiedz się więcej o [agents](https://jpfchang.org/pfcode/docs/agents).

### Dokumentacja

Więcej informacji o konfiguracji pfcode znajdziesz w [**dokumentacji**](https://jpfchang.org/pfcode/docs).

### Współtworzenie

Jeśli chcesz współtworzyć pfcode, przeczytaj [contributing docs](./CONTRIBUTING.md) przed wysłaniem pull requesta.

### Budowanie na pfcode

Jeśli pracujesz nad projektem związanym z pfcode i używasz "pfcode" jako części nazwy (na przykład "pfcode-dashboard" lub "pfcode-mobile"), dodaj proszę notatkę do swojego README, aby wyjaśnić, że projekt nie jest tworzony przez zespół pfcode i nie jest z nami w żaden sposób powiązany.

### FAQ

#### Czym to się różni od Claude Code?

Jest bardzo podobne do Claude Code pod względem możliwości. Oto kluczowe różnice:

- 100% open source
- Niezależne od dostawcy. Chociaż polecamy modele oferowane przez [provider documentation](https://jpfchang.org/pfcode/docs/providers); pfcode może być używany z Claude, OpenAI, Google, a nawet z modelami lokalnymi. W miarę jak modele ewoluują, różnice będą się zmniejszać, a ceny spadać, więc ważna jest niezależność od dostawcy.
- Wbudowane wsparcie LSP
- Skupienie na TUI. pfcode jest budowany przez użytkowników neovim i twórców [terminal.shop](https://terminal.shop); przesuwamy granice tego, co jest możliwe w terminalu.
- Architektura klient/serwer. Pozwala np. uruchomić pfcode na twoim komputerze, a sterować nim zdalnie z aplikacji mobilnej. To znaczy, że frontend TUI jest tylko jednym z możliwych klientów.

---

**Dołącz do naszej społeczności** [Discord](https://jpfchang.org/pfcode/discord) | [X.com](https://x.com/JohnThre)
