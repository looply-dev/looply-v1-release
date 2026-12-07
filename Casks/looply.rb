cask "looply" do
  version "0.1.1"
  sha256 "8dd2627f62777b329994e6561fc3d3b9bd823d52b779a6dd8c4a6f7b556ce9a9"

  url "https://github.com/looply-dev/looply-v1-release/releases/download/v#{version}/Looply-#{version}-arm64.dmg"
  name "Looply"
  desc "Local code review with Codex or Claude Code"
  homepage "https://github.com/looply-dev/looply-v1-release"

  # 应用自己更新；brew upgrade 默认跳过它。
  auto_updates true
  depends_on arch: :arm64
  depends_on macos: ">= :monterey"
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
