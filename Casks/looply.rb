cask "looply" do
  version "0.1.15"
  sha256 "567259c92b2932a3aa95870a0ed73e7e7fdfb5fbb83c5856b89ad2ebe551c3d3"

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

  # 先退出应用，再运行 looply uninstall：停止 looplyd（它不随应用退出），删除 Looply 的记忆钩子和 Skill；审核、记忆和设置留在 ~/.looply。
  # 然后删除应用写的 ~/.local/bin/looply 脚本，只删第二行是 Looply 标记的文件。
  # 最后删除 setup.json，它记着「第一次打开时已经装过 Skill 和钩子」：重新安装后，Looply 像第一次打开一样再装一次。
  # 用 sh 运行：应用已经被手动删除时，缺少的可执行文件不会让卸载失败。
  uninstall quit:   "personal.looply.desktop",
            script: {
              executable:   "/bin/sh",
              args:         ["-c", "'#{appdir}/Looply.app/Contents/Resources/bin/looply' uninstall; " \
                                   "f=\"$HOME/.local/bin/looply\"; " \
                                   "grep -qs '^# Looply command: Looply.app writes' \"$f\" && rm -f \"$f\"; " \
                                   "rm -f \"$HOME/Library/Application Support/Looply/setup.json\""],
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
