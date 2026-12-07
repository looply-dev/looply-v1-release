cask "looply" do
  version "0.1.2"
  sha256 "b7d1b55d9bdf3f36ee74ada2baccaa57e9b42751c226480a8acc20895708ce28"

  url "https://github.com/looply-dev/looply-v1-release/releases/download/v#{version}/Looply-#{version}-arm64.dmg"
  name "Looply"
  desc "Local code review with Codex or Claude Code"
  homepage "https://github.com/looply-dev/looply-v1-release"

  # 应用自己更新；brew upgrade 默认跳过它。
  auto_updates true
  depends_on arch: :arm64
  depends_on macos: :monterey
  depends_on formula: "gh"

  app "Looply.app"
  binary "#{appdir}/Looply.app/Contents/Resources/bin/looply"

  uninstall quit: "personal.looply.desktop"

  # 审核、记忆和设置在 ~/.looply，zap 也不删除。
  zap trash: [
    "~/Library/Application Support/Looply",
    "~/Library/Caches/looply-personal-updater",
    "~/Library/Logs/Looply",
    "~/Library/Preferences/personal.looply.desktop.plist",
    "~/Library/Saved Application State/personal.looply.desktop.savedState",
  ]
end
