# Looply releases

Releases of the Looply desktop app for Macs with Apple silicon (macOS 12 or later). The source code is not in this repository.

Looply needs Git, a signed-in [GitHub CLI](https://cli.github.com) (`gh auth login`), and a signed-in Codex or Claude Code.

## Install

Download `Looply-<version>-arm64.dmg` from [Releases](https://github.com/looply-dev/looply-v1-release/releases) and drag Looply to Applications.

Or use Homebrew:

```sh
brew tap looply-dev/looply-v1-release https://github.com/looply-dev/looply-v1-release
brew install --cask looply-dev/looply-v1-release/looply
```

Then run `looply install` in a terminal.

## Updates

Looply downloads new versions itself and asks you to restart. `brew upgrade` skips Looply for this reason.
