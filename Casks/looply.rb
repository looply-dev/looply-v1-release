cask "looply" do
  version "0.1.3"
  sha256 "9bcb66c01a5fa2c089b53580cd9178f139a7869da1013faf702c08aa493d81cb"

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

  # 先退出应用，再停止 looplyd：looplyd 不随应用退出，删除应用后它会一直运行。
  # 用 sh 运行：应用已经被手动删除时，缺少的可执行文件不会让卸载失败。
  uninstall quit:   "personal.looply.desktop",
            script: {
              executable:   "/bin/sh",
              args:         ["-c", "'#{appdir}/Looply.app/Contents/Resources/bin/looply' daemon stop"],
              must_succeed: false,
            }

  # 审核、记忆和设置在 ~/.looply，zap 也不删除。
  zap trash: [
    "~/Library/Application Support/Looply",
    "~/Library/Caches/looply-personal-updater",
    "~/Library/Logs/Looply",
    "~/Library/Preferences/personal.looply.desktop.plist",
    "~/Library/Saved Application State/personal.looply.desktop.savedState",
  ]
end
