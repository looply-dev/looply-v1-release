"use strict";
const KEY = 'looply-guide-v2';
/* [Chinese asset, English asset, crop box in 1600 × 952 screenshot pixels] */
const FULL = [0, 0, 1600, 952];
const IMG = {
  'onb-1': ['845c8efef9d54b54a06956619cf31ec3', '65184c508e49b58544ab04633a4e2502', FULL],
  'onb-3': ['a1f41667812cca7fdb16024d80019cc1', 'ccd5cbc7595db3b5c118069f26521a8b', FULL],
  'space-menu': ['95df501f591b56df84e99a91271819c3', 'e7b25279e2111705e009ff7819c35226', [0, 0, 760, 330]],
  'ws-settings': ['549ad84ba16ff640cf1ab01ef0e43a9d', '9fdfc03abcd4f75662af1034298a4609', [250, 60, 1200, 560]],
  'report': ['9303b464eded7a2ea77bef7262e135ec', '8954d2cbfd8c0debb5467acada62a93a', FULL],
  'findings': ['8a216b106ef41773042b7fd3e8750a99', '6d55b0ccb01203bd02619b88c189b9c8', FULL],
  'watch': ['955842e8799acdd70e9f38267646405f', 'c6b3445aef226f04e023421b670094c1', [250, 70, 1200, 350]],
  'requests': ['04ed9e0f63ef09288720e743c022279a', 'b3b3be34fc6721fa0b28deac95e69a6e', FULL],
  'memory-you': ['5d356cf469583bd4f4c12eb2a2f2a89a', '69bb789c6110af5b7cf9e6714f215bb6', [250, 70, 1350, 510]],
  'settings-memory': ['2522157ac89952344cacf28682211d01', 'e65bdacf9b8fd9242a71b59dc5ecf888', [250, 70, 1200, 350]],
  'overview': ['136f52f0bacc2921e0a310d0ab35bfb8', '632a11da51772a18fa5110de69d3f2ac', FULL],
  'memory-project': ['071d0ae46830c18f2ea022c9a12b6ce4', '91ff61f9eea49964627d4fb8f4dce589', FULL]
};
/* Marker centres in 1600 × 952 screenshot pixels, in the order of the steps under each picture. English labels are longer, so English has its own positions. */
const MARKS = {
  'onb-1': [[[1090, 296], [465, 470], [1020, 892]], [[1090, 319], [460, 495], [985, 892]]],
  'onb-3': [[[785, 262], [236, 372], [1125, 892]], [[760, 262], [230, 372], [1050, 892]]],
  'space-menu': [[[264, 47], [190, 128], [110, 206], [222, 206]], [[264, 47], [190, 128], [175, 206], [310, 206]]],
  'ws-settings': [[[420, 351], [1290, 220], [1410, 288]], [[470, 351], [1250, 228], [1415, 297]]],
  'report': [[[575, 528], [1055, 242], [915, 366], [1470, 194]], [[600, 528], [1148, 242], [920, 366], [1470, 194]]],
  'findings': [[[1130, 353], [960, 474], [1180, 689], [1195, 731], [975, 905]], [[1120, 353], [1035, 470], [1212, 689], [1205, 731], [1040, 905]]],
  'watch': [[[420, 389], [1290, 101], [995, 156], [1255, 126], [1410, 156]], [[470, 389], [1230, 101], [925, 156], [1310, 186], [1410, 156]]],
  'requests': [[[1371, 72], [1468, 72], [535, 194], [1090, 254], [1120, 316], [1460, 377]], [[1291, 75], [1424, 75], [560, 194], [1105, 254], [1140, 316], [1432, 377]]],
  'memory-you': [[[480, 124], [610, 282], [620, 372], [1380, 118]], [[445, 110], [655, 282], [620, 372], [1462, 118]]],
  'settings-memory': [[[420, 190], [1230, 157], [1250, 220]], [[470, 190], [1395, 167], [1395, 239]]],
  'overview': [[[1345, 219], [1410, 319], [1320, 653]], [[1360, 219], [1368, 347], [1355, 735]]],
  'memory-project': [[[440, 271], [640, 168], [1010, 210], [1262, 525]], [[440, 271], [660, 168], [965, 210], [1262, 569]]]
};
const PR412 = 'https://github.com/example/widgets/pull/412';
const PR431 = 'https://github.com/example/widgets/pull/431';

const BASE = { isH: false, isP: false, isList: false, isBul: false, isNote: false, isCmd: false, isShot: false, isTerm: false, isTable: false };
function S(str) {
  return String(str).split('`').map(function (t, i) { return { t: t, c: i % 2 === 1, p: i % 2 === 0 }; }).filter(function (g) { return g.t; });
}
const H = (t) => Object.assign({}, BASE, { isH: true, t: t });
const P = (t) => Object.assign({}, BASE, { isP: true, segs: S(t) });
const L = (arr) => Object.assign({}, BASE, { isList: true, numCls: 'num', items: arr.map((x, i) => ({ n: i + 1, segs: S(x) })) });
const U = (arr) => Object.assign({}, BASE, { isBul: true, items: arr.map((x) => ({ segs: S(x) })) });
const N = (tone, t) => Object.assign({}, BASE, { isNote: true, cls: 'note ' + tone, segs: S(t) });
/* A sentence the user can say to Codex or Claude Code, with a copy button. */
const C = (id, label, text) => Object.assign({}, BASE, { isCmd: true, id: id, label: label, text: text });
const SH = (key, cap, alt) => Object.assign({}, BASE, { isShot: true, key: key, cap: cap, alt: alt });
/* A short conversation: [who, text, marker]; who is u (you), a (agent), o (result line) */
const TM = (aria, lines) => Object.assign({}, BASE, { isTerm: true, aria: aria, raw: lines });

function agentPage(z) {
  const T = (a, b) => z ? a : b;
  const say = T('对 Codex 或 Claude Code 说', 'Say to Codex or Claude Code');
  return {
    hero: {
      title: T('在 Codex 或 Claude Code 中使用 Looply', 'Use Looply in Codex or Claude Code'),
      lead: T('在你的项目中打开 Codex 或 Claude Code，用一句话提出请求。下面的对话是示例。', 'Open Codex or Claude Code in your project and ask in one sentence. The conversations below are examples.'),
      showAgent: true
    },
    secs: [
      { id: 'a-review', title: T('审核我的改动', 'Review my changes'), blocks: [
        C('review', say, T('用 Looply 审一下我的改动', 'Review my changes with Looply')),
        TM(T('对话示例：审核我的改动', 'Example conversation: review my changes'), [
          ['u', T('用 Looply 审一下我的改动', 'Review my changes with Looply'), 1],
          ['a', T('我建议审核这些改动：从 main 分出后的 2 个提交，加上还没提交的修改，共 4 个文件。可以吗？', 'I suggest reviewing these changes: the 2 commits since main and your uncommitted edits, 4 files in all. Is that right?'), 2],
          ['u', T('可以', 'Yes'), 3],
          ['a', T('审核完成，发现 2 个问题：', 'The review is done. It found 2 problems:')],
          ['o', T('高  Backoff has no upper bound', 'High    Backoff has no upper bound')],
          ['o', T('中  Retry counter is shared across deliveries', 'Medium  Retry counter is shared across deliveries')],
          ['a', T('两个问题都来自这次改动，建议修复。要我修复哪几个？', 'This change caused both problems. I suggest fixing them. Which ones do you want me to fix?'), 4]
        ]),
        L([
          T('在项目中输入请求。', 'Type the request in your project.'),
          T('Agent 告诉你要审核哪些改动，然后等你回答。', 'The agent tells you which changes it will review, then waits for you.'),
          T('回答「可以」。范围不对时，直接说你要的范围。', 'Answer "Yes". If the changes are not the ones you want, say which ones.'),
          T('阅读问题和建议。Agent 不会自己改代码，由你决定修复哪些。', 'Read the problems and the advice. The agent does not change code by itself. You decide what to fix.')
        ]),
        P(T('你也可以这样说：', 'You can also say:')),
        U([
          T('「只审还没提交的修改」', '"Review only my uncommitted edits"'),
          T('「只审已暂存的改动」', '"Review only my staged changes"'),
          T('「审核最近 3 个提交」', '"Review my last 3 commits"'),
          T('「只审 src/webhooks 目录」', '"Review only the src/webhooks folder"')
        ]),
        P(T('结果也会出现在 Looply App 的「我的改动」页面。', 'The result also shows on the My changes page of the Looply App.'))
      ]},
      { id: 'a-rf', title: T('审核并修复我的改动', 'Review and fix my changes'), blocks: [
        P(T('只有你明确说「审核并修复」或「Review & Fix」时，Agent 才会修改代码。', 'The agent changes code only when you clearly say "Review & Fix" or "review and fix".')),
        C('rf', say, T('用 Looply 审核并修复我的改动', 'Review & Fix my changes with Looply')),
        TM(T('对话示例：审核并修复', 'Example conversation: Review & Fix'), [
          ['u', T('用 Looply 审核并修复我的改动', 'Review & Fix my changes with Looply'), 1],
          ['a', T('我会审核从 main 分出后的 2 个提交和还没提交的修改，共 4 个文件。修复会留在你的工作区，我不提交，也不推送。可以吗？', 'I will review the 2 commits since main and your uncommitted edits, 4 files in all. The fixes stay in your working copy. I do not commit or push. Is that right?'), 2],
          ['u', T('可以', 'Yes')],
          ['a', T('发现 3 个问题。我修复其中 2 个，它们来自这次改动。第 3 个只让日志变长，我跳过它。', 'I found 3 problems. I fix 2 of them, because this change caused them. The third one only makes the log longer, so I skip it.'), 3],
          ['a', T('修复后测试通过。再次审核没有发现需要修复的问题。', 'After the fixes, the tests pass. The next review finds nothing more to fix.')],
          ['a', T('完成。已修复：退避没有上限、重试计数共用。已跳过：日志重复。修改在你的工作区，还没有提交。', 'Done. Fixed: backoff has no upper bound, retry counter is shared. Skipped: log repeats the payload. The edits are in your working copy and are not committed.'), 4]
        ]),
        L([
          T('输入请求。', 'Type the request.'),
          T('确认要审核的改动。Agent 也会告诉你修复放在哪里。', 'Confirm the changes to review. The agent also tells you where the fixes will go.'),
          T('Agent 说明修复哪些问题、跳过哪些、为什么。你不用逐个选择。需要你决定时，它会停下来问你。', 'The agent says which problems it fixes, which it skips and why. You do not pick them one by one. When a decision is yours, it stops and asks you.'),
          T('阅读总结，检查修改，然后自己提交。', 'Read the summary, check the edits, then commit them yourself.')
        ]),
        H(T('修复你自己的 PR', 'Fix your own PR')),
        C('rfpr', say, T('用 Looply 审核并修复 ', 'Review & Fix with Looply ') + PR412),
        U([
          T('Agent 先确认这是你的 PR，然后把修复提交并推送到这个 PR 的分支。', 'The agent first checks that the PR is yours. Then it commits the fixes and pushes them to the PR branch.'),
          T('Agent 不会改写已经推送的提交。', 'The agent does not rewrite commits that are already pushed.'),
          T('Agent 不会合并、批准或评论 PR。是否合并由你决定。', 'The agent never merges, approves or comments on the PR. You decide when to merge.')
        ]),
        N('dg', T('别人的 PR 不能使用审核并修复。Agent 只给出评估，不修改代码。', 'You cannot use Review & Fix on someone else\'s PR. The agent only gives its assessment and does not change code.')),
        N('wn', T('审核并修复需要 Looply 0.1.21 或更新版本。如果你的版本更早，请先更新 Looply。', 'Review & Fix needs Looply 0.1.21 or later. If your version is older, update Looply first.')),
        H(T('在 Looply App 查看结果', 'See the result in the Looply App')),
        SH('report', T('我的改动 › 报告', 'My changes › report'), T('我的改动页面，右侧是 PR #412 的报告', 'My changes page with the report of PR #412 on the right')),
        L([
          T('在「我的改动」点击这一行。', 'In My changes, click the row.'),
          T('在「概览」「改动」「问题」之间切换。', 'Switch between Overview, Changes and Findings.'),
          T('「结论」显示现在还有多少问题。', 'Conclusion shows how many problems are left.'),
          T('点击「PR」在浏览器中打开 PR。', 'Click PR to open the PR in your browser.')
        ])
      ]},
      { id: 'a-pr', title: T('审核别人的 PR', 'Review someone else\'s PR'), blocks: [
        C('pr', T('在这个仓库的项目中说', 'Say in a project of this repository'), T('用 Looply 审核 ', 'Review with Looply ') + PR431),
        TM(T('对话示例：审核别人的 PR', 'Example conversation: review someone else\'s PR'), [
          ['u', T('用 Looply 审核 ', 'Review with Looply ') + PR431, 1],
          ['a', T('审核完成，发现 2 个问题：', 'The review is done. It found 2 problems:'), 2],
          ['o', T('高  Retries reuse the key of the first send', 'High    Retries reuse the key of the first send')],
          ['o', T('中  Key column has no index', 'Medium  Key column has no index')],
          ['a', T('这是 lin 的 PR，我只给出评估，不修改代码。第 1 个问题成立：接收方连续两次返回 503 时，会收到重复事件。', 'This PR is by lin, so I only give my assessment and change no code. The first problem is real: when a receiver returns 503 twice, it gets duplicate events.'), 3]
        ]),
        L([
          T('在这个仓库的项目中输入请求，带上 PR 链接。', 'In a project of this repository, type the request with the PR link.'),
          T('等待结果。', 'Wait for the result.'),
          T('阅读评估。要回复作者时，你自己把意见写到 PR 上。', 'Read the assessment. To reply to the author, write your comment on the PR yourself.')
        ]),
        N('dg', T('Looply 不会在 PR 上评论、批准或合并。', 'Looply never comments on, approves or merges a PR.'))
      ]},
      { id: 'a-mem', title: T('询问过去的决定', 'Ask about earlier decisions'), blocks: [
        P(T('Looply 记得你的偏好和项目中的决定。你可以直接问 Agent。', 'Looply remembers your preferences and the decisions in your projects. You can ask the agent directly.')),
        C('mem', say, T('我们之前为什么把 webhook 重试上限定为 5 次？', 'Why did we set the webhook retry limit to 5?')),
        TM(T('对话示例：询问过去的决定', 'Example conversation: ask about an earlier decision'), [
          ['u', T('我们之前为什么把 webhook 重试上限定为 5 次？', 'Why did we set the webhook retry limit to 5?'), 1],
          ['a', T('11 月 29 日的记录：投递最多重试 5 次，然后进入 dead-letter 队列。记录可能已经过时，我也看了现在的代码，它们一致。', 'From the record of November 29: a delivery is retried at most 5 times, then goes to the dead-letter queue. A record can be out of date, so I also checked the current code. They agree.'), 2]
        ]),
        L([
          T('问一个和过去的决定或你的偏好有关的问题。', 'Ask about an earlier decision or one of your preferences.'),
          T('Agent 引用记录。记录和现在的代码不同时，以代码为准。', 'The agent quotes the record. If the record and the current code differ, the code is right.')
        ]),
        P(T('只有加入空间的仓库有项目记忆。不想让 Agent 读取记忆时，在 Looply App 的「设置 › 记忆」关闭。', 'Only repositories in a workspace get project memory. To stop agents from reading memory, turn it off in Settings › Memory of the Looply App.'))
      ]},
      { id: 'a-policy', title: T('确认项目规范', 'Confirm project policies'), blocks: [
        P(T('规范是项目要遵守的一句话规则。Looply 从你的会话中找出候选。你确认之后，它才生效。', 'A policy is a one-sentence rule for a project. Looply finds candidates in your sessions. A candidate applies only after you confirm it.')),
        TM(T('对话示例：审核后确认规范', 'Example conversation: confirm a policy after a review'), [
          ['a', T('这个项目有 2 条待确认的规范。第 1 条：「重试必须有上限」。确认、修改后确认、拒绝，还是以后再说？', 'This project has 2 policy candidates. First: "Retries must have an upper bound". Confirm, edit and confirm, reject, or later?'), 1],
          ['u', T('确认', 'Confirm'), 2],
          ['a', T('已确认。以后的审核会按这条规范检查代码。', 'Confirmed. Later reviews check the code against this policy.'), 3]
        ]),
        L([
          T('审核结束后，Agent 可能问你几条候选。', 'After a review, the agent can ask you about a few candidates.'),
          T('回答确认、修改后确认、拒绝或以后再说。拒绝的候选不会再出现。', 'Answer confirm, edit and confirm, reject, or later. A rejected candidate does not come back.'),
          T('确认后的规范用于以后的审核。你也可以在 Looply App 的「记忆」中确认或停用规范。', 'Later reviews use the confirmed policy. You can also confirm or turn off policies in Memory of the Looply App.')
        ])
      ]}
    ]
  };
}

function appPage(z) {
  const T = (a, b) => z ? a : b;
  return {
    hero: {
      title: T('在 Looply App 中查看和管理', 'See and manage in the Looply App'),
      lead: T('图中的数字与下面的步骤对应。截图来自真实界面，数据是虚构的样例。', 'The numbers in each picture match the steps below it. The screenshots come from the real app with fictional sample data.'),
      showAgent: false
    },
    secs: [
      { id: 'p-setup', title: T('创建空间并加入仓库', 'Create a workspace and add repositories'), blocks: [
        SH('onb-1', T('第一次打开：第 1 步', 'First start: step 1'), T('首次设置第 1 步，输入空间名称并选择编码 Agent', 'First setup step 1: name the workspace and choose a coding agent')),
        L([
          T('输入空间名称，例如「工作」。', 'Type a workspace name, for example "Work".'),
          T('选择你使用的 Codex 或 Claude Code。', 'Choose Codex or Claude Code.'),
          T('点击「继续」。第 2 步连接 GitHub 等代码平台。', 'Click Continue. Step 2 connects GitHub or another code host.')
        ]),
        SH('onb-3', T('第一次打开：第 3 步', 'First start: step 3'), T('首次设置第 3 步，搜索并勾选仓库', 'First setup step 3: search and select repositories')),
        L([
          T('搜索仓库，或粘贴仓库链接。', 'Search for a repository, or paste its link.'),
          T('勾选要加入空间的仓库。', 'Select the repositories to add.'),
          T('点击加入按钮。「概览」页面打开。', 'Click the add button. The Overview page opens.')
        ]),
        N('wn', T('这三步设置需要 Looply 0.1.21 或更新版本。更早的版本设置步骤不同。', 'This three-step setup needs Looply 0.1.21 or later. Earlier versions show different setup steps.'))
      ]},
      { id: 'p-space', title: T('切换和管理空间', 'Switch and manage workspaces'), blocks: [
        SH('space-menu', T('侧栏顶部的空间菜单', 'Workspace menu at the top of the sidebar'), T('打开的空间菜单', 'Open workspace menu')),
        L([
          T('点击侧栏顶部的空间名称。', 'Click the workspace name at the top of the sidebar.'),
          T('选择另一个空间。你仍停留在同一个页面。', 'Choose another workspace. You stay on the same page.'),
          T('「管理空间」打开空间设置。', 'Manage workspace opens the workspace settings.'),
          T('「新建空间」创建一个新的空间。', 'New workspace creates a workspace.')
        ]),
        SH('ws-settings', T('设置 › 空间', 'Settings › Workspaces'), T('空间设置，列出空间中的仓库', 'Workspace settings with the repositories of the workspace')),
        L([
          T('在设置中打开「空间」。', 'In Settings, open Workspaces.'),
          T('「添加仓库」把仓库加入这个空间。', 'Add repository adds a repository to this workspace.'),
          T('「移除」把仓库移出空间。', 'Remove takes a repository out of the workspace.')
        ])
      ]},
      { id: 'p-report', title: T('查看审核结果', 'Read a review result'), blocks: [
        SH('report', T('我的改动 › 报告', 'My changes › report'), T('我的改动页面，右侧是 PR #412 的报告', 'My changes page with the report of PR #412 on the right')),
        L([
          T('在「我的改动」点击一行。你自己的 PR 和本地改动都在这里。', 'In My changes, click a row. Your own PRs and local changes are here.'),
          T('在「概览」「改动」「问题」之间切换。', 'Switch between Overview, Changes and Findings.'),
          T('「结论」显示问题数量和等级。', 'Conclusion shows the number and level of the problems.'),
          T('点击「PR」在浏览器中打开 PR。', 'Click PR to open the PR in your browser.')
        ]),
        SH('findings', T('问题标签', 'Findings tab'), T('问题标签，展开一个问题', 'Findings tab with one problem open')),
        L([
          T('点击一个问题，打开详情。', 'Click a problem to open it.'),
          T('看它的后果、什么时候发生、有多常见。', 'Read its consequence, when it happens and how common it is.'),
          T('「位置」显示文件和行号。', 'Location shows the file and the lines.'),
          T('点击「在改动中查看」，跳到对应的代码。', 'Click View in Changes to go to the code.'),
          T('低等级问题收在底部，需要时展开。', 'Low-level problems are folded at the bottom. Open them when you need them.')
        ])
      ]},
      { id: 'p-watch', title: T('关注别人的仓库', 'Watch other people\'s repositories'), blocks: [
        P(T('关注一个仓库后，它的新 PR 出现在「审核请求」页面。', 'When you watch a repository, its new PRs show on the Review requests page.')),
        SH('watch', T('设置 › 审核请求', 'Settings › Review requests'), T('审核请求设置，列出关注的仓库', 'Review request settings with the watched repositories')),
        L([
          T('在设置中打开「审核请求」。', 'In Settings, open Review requests.'),
          T('点击「添加仓库」，输入仓库，例如 example/widgets。', 'Click Add repository and type the repository, for example example/widgets.'),
          T('选择「请求我审的」或「所有新的」PR。', 'Choose Requested from me or All new PRs.'),
          T('打开「自动审核」，Looply 会自己审核新 PR。', 'Turn on Auto review to let Looply review new PRs by itself.'),
          T('点击「×」停止关注。已有的审核结果保留。', 'Click × to stop watching. Existing results stay.')
        ]),
        SH('requests', T('审核请求页面', 'Review requests page'), T('审核请求页面，按仓库分组', 'Review requests page grouped by repository')),
        L([
          T('「审核链接」：粘贴一个 PR 链接，马上审核。', 'Review a link: paste a PR link to review it now.'),
          T('「添加仓库」：再关注一个仓库。', 'Add repository: watch one more repository.'),
          T('仓库名旁边显示关注范围和是否自动审核。', 'Next to the repository name you see what is watched and whether auto review is on.'),
          T('「排队中」：自动审核一次审一个，其他 PR 等待。', 'Queued: auto review does one PR at a time. Other PRs wait.'),
          T('审完的 PR 显示问题数量。点击「查看」打开结果。', 'A reviewed PR shows its number of problems. Click View to open the result.'),
          T('今天的自动审核次数用完后，点击「开始审核」手动审核。', 'When today\'s auto reviews are used up, click Start review to review it yourself.')
        ]),
        N('dg', T('自动审核只审核，不修复、不评论、不合并。', 'Auto review only reviews. It never fixes, comments or merges.'))
      ]},
      { id: 'p-memory', title: T('查看记忆', 'See your memory'), blocks: [
        SH('memory-you', T('记忆 › 关于你', 'Memory › About you'), T('记忆页面，关于你', 'Memory page, About you')),
        L([
          T('打开「记忆」，选择「关于你」。它在所有空间中相同。', 'Open Memory and choose About you. It is the same in every workspace.'),
          T('「偏好」：你希望 Agent 怎样工作。', 'Preferences: how you want agents to work.'),
          T('「不要做」：Agent 应该避免的事。', 'Do not: what agents must avoid.'),
          T('「人和团队」：你提到过的人。', 'People and teams: people you mentioned.')
        ]),
        P(T('选择「空间概况」可以看到整个空间的情况，它每晚更新一次。选择一个项目可以看到这个项目的记忆。', 'Choose Workspace overview to see the whole workspace. It is updated each night. Choose a project to see the memory of that project.')),
        SH('settings-memory', T('设置 › 记忆', 'Settings › Memory'), T('记忆设置', 'Memory settings')),
        L([
          T('在设置中打开「记忆」。', 'In Settings, open Memory.'),
          T('「Agent 读取记忆」：关闭后，Agent 不再得到你的记忆。', 'Agents read memory: when it is off, agents no longer get your memory.'),
          T('「候选过期天数」：没有确认的规范候选在这些天后消失，默认 7 天。', 'Candidate expiry: unconfirmed policy candidates go away after this many days. The default is 7.')
        ])
      ]},
      { id: 'p-policy', title: T('确认和停用规范', 'Confirm and turn off policies'), blocks: [
        SH('overview', T('概览 › 规范', 'Overview › Policies'), T('概览页面，右侧是规范卡片', 'Overview page with the Policies card on the right')),
        L([
          T('「待你确认」列出候选，最快过期的在前面。', 'To confirm lists the candidates. Those that expire first are on top.'),
          T('点击「确认」或「拒绝」。拒绝的候选不会再出现。', 'Click Confirm or Reject. A rejected candidate does not come back.'),
          T('「生效」列出已经确认的规范。', 'In effect lists the confirmed policies.')
        ]),
        SH('memory-project', T('记忆 › 项目', 'Memory › project'), T('项目记忆页面，显示待确认和生效的规范', 'Project memory page with policy candidates and active policies')),
        L([
          T('在「记忆」中选择一个项目。', 'In Memory, choose a project.'),
          T('「待你确认」列出候选和剩余天数。确认前可以直接修改文字。', 'To confirm lists the candidates and the days left. You can edit the text before you confirm.'),
          T('点击「确认」或「拒绝」。', 'Click Confirm or Reject.'),
          T('点击「停用」让规范不再生效。在「已停用」中可以重新启用。', 'Click Disable to turn a policy off. You can turn it on again under Disabled.')
        ]),
        N('in', T('标有「给 Agent」的规范说明 Agent 怎样工作，审核不检查它们。', 'Policies marked For agents say how agents work. Reviews do not check them.'))
      ]}
    ]
  };
}

/* Static renderer for the guide. Same output as the Claude Design board, without a framework. */
(function () {
  const SEC_PAGE = {};
  [true, false].forEach(function (z) {
    agentPage(z).secs.forEach(function (s) { SEC_PAGE[s.id] = 'agent'; });
    appPage(z).secs.forEach(function (s) { SEC_PAGE[s.id] = 'app'; });
  });

  const state = { lang: 'zh', page: 'agent', agent: 'claude', copied: '', mode: '' };
  let saved = null;
  try { saved = JSON.parse(window.localStorage.getItem(KEY) || 'null'); } catch (e) { saved = null; }
  if (saved) {
    state.lang = saved.lang === 'en' ? 'en' : 'zh';
    state.page = saved.page === 'app' ? 'app' : 'agent';
    state.agent = saved.agent === 'codex' ? 'codex' : 'claude';
  } else if (!/^zh/i.test(navigator.language || '')) {
    state.lang = 'en';
  }
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'en' || q === 'zh') state.lang = q;
  const hashId = decodeURIComponent(location.hash.slice(1));
  if (SEC_PAGE[hashId]) state.page = SEC_PAGE[hashId];

  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const segs = (list) => list.map((g) => g.c ? '<code class="ic">' + esc(g.t) + '</code>' : esc(g.t)).join('');
  let ct = 0;

  function save() {
    try { window.localStorage.setItem(KEY, JSON.stringify({ lang: state.lang, page: state.page, agent: state.agent })); } catch (e) { /* private mode: keep the choice only in this tab */ }
  }

  function block(b, z, cx) {
    const T = (a, c) => z ? a : c;
    if (b.isH) return '<h3>' + esc(b.t) + '</h3>';
    if (b.isP) return '<p class="tx">' + segs(b.segs) + '</p>';
    if (b.isList) return '<ol class="ol">' + b.items.map((i) => '<li><span class="' + b.numCls + '">' + i.n + '</span><span>' + segs(i.segs) + '</span></li>').join('') + '</ol>';
    if (b.isBul) return '<ul class="ul">' + b.items.map((i) => '<li>' + segs(i.segs) + '</li>').join('') + '</ul>';
    if (b.isNote) return '<div class="' + esc(b.cls) + '" role="note"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="8" cy="8" r="6.5"></circle><path d="M8 7.2v4"></path><path d="M8 4.8v.2"></path></svg><span>' + segs(b.segs) + '</span></div>';
    if (b.isCmd) {
      const on = state.copied === b.id;
      const btn = on ? (state.mode === 'ok' ? T('已复制', 'Copied') : T('已选中', 'Selected')) : T('复制', 'Copy');
      return '<div class="cmd"><div class="cmd-h"><span>' + esc(b.label) + '</span><button class="btn" type="button" data-copy="' + esc(b.id) + '" aria-label="' + esc(T('复制：', 'Copy: ') + b.text) + '">' + btn + '</button></div>' +
        '<pre id="cmd-' + esc(b.id) + '">' + esc(b.text) + '</pre>' +
        (on && state.mode === 'manual' ? '<p class="cmd-tip" role="status">' + esc(T('浏览器不允许自动复制。文字已选中：按 ⌘C 或 Ctrl+C 复制。', 'The browser blocked automatic copy. The text is selected: press ⌘C or Ctrl+C.')) + '</p>' : '') + '</div>';
    }
    if (b.isShot) {
      const c = IMG[b.key][2];
      const marks = MARKS[b.key][z ? 0 : 1].map((m, k) => '<span class="mk" style="left:' + ((m[0] - c[0]) / c[2] * 100).toFixed(1) + '%;top:' + ((m[1] - c[1]) / c[3] * 100).toFixed(1) + '%" aria-hidden="true">' + (k + 1) + '</span>').join('');
      return '<figure class="shot"><div class="shot-x" style="max-width:' + Math.round(c[2] * 1.2) + 'px"><div class="shot-f">' +
        '<img src="assets/img/' + b.key + '-' + (z ? 'zh' : 'en') + '.jpg" alt="' + esc(b.alt) + '" width="' + c[2] + '" height="' + c[3] + '" loading="lazy" decoding="async">' + marks +
        '</div></div><figcaption class="cap">' + esc(b.cap) + '</figcaption></figure>';
    }
    if (b.isTerm) {
      const g = { u: '>', a: cx ? '•' : '⏺', o: ' ' };
      return '<div class="term" role="img" aria-label="' + esc(b.aria) + '"><div class="term-h"><span class="dots"><i></i><i></i><i></i></span><b>' + (cx ? 'Codex' : 'Claude Code') + '</b></div><div class="term-b">' +
        b.raw.map((l) => '<div class="tl ' + l[0] + '"><span class="g">' + g[l[0]] + '</span><span class="x">' + esc(l[1]) + '</span>' + (l[2] ? '<span class="num">' + esc(l[2]) + '</span>' : '') + '</div>').join('') + '</div></div>';
    }
    if (b.isTable) {
      const row = (cells, cls, role) => '<div class="tr' + cls + '" role="row" style="grid-template-columns:' + esc(b.cols) + '">' + cells.map((c) => '<div role="' + role + '">' + c + '</div>').join('') + '</div>';
      return '<div class="tbw" role="table">' + row(b.head.map((h) => esc(h.t)), ' th', 'columnheader') + b.rows.map((r) => row(r.cells.map((c) => segs(c.segs)), '', 'cell')).join('') + '</div>';
    }
    return '';
  }

  function render() {
    const z = state.lang === 'zh'; const cx = state.agent === 'codex';
    const T = (a, b) => z ? a : b;
    const data = state.page === 'app' ? appPage(z) : agentPage(z);
    document.documentElement.lang = z ? 'zh-CN' : 'en';
    document.title = T('Looply 使用说明', 'Looply guide');
    const tab = (p, label) => '<button type="button" class="' + (state.page === p ? 'on' : '') + '" data-page="' + p + '" aria-pressed="' + (state.page === p) + '">' + label + '</button>';
    const seg = (attr, val, cur, label) => '<button type="button" class="' + (cur === val ? 'on' : '') + '" data-' + attr + '="' + val + '" aria-pressed="' + (cur === val) + '">' + label + '</button>';
    const secs = data.secs.map((s, i) => ({ id: s.id, title: s.title, n: String(i + 1).padStart(2, '0'), blocks: s.blocks }));
    const hero = data.hero;
    document.getElementById('app').innerHTML =
      '<div class="pg" id="top">' +
      '<header class="pn top"><div class="brand"><svg width="32" height="32" viewBox="140 36 132 132" aria-hidden="true"><rect x="140" y="36" width="132" height="132" rx="28" fill="#fdfcfb"></rect><path d="M251.84,91.32 A45.5,45.5 0 1 1 218.7,58.18" fill="none" stroke="#38474f" stroke-width="18"></path><polygon points="262.77,48.18 254.29,82.12 228.83,56.66" fill="#b5462c"></polygon></svg>' +
      '<div class="brand-t"><span class="brand-n">' + T('Looply 使用说明', 'Looply guide') + '</span><span class="brand-s">' + T('边看边在你的环境中操作', 'Follow along in your own setup') + '</span></div></div>' +
      '<nav class="tabs" aria-label="' + T('页面', 'Pages') + '">' + tab('agent', 'Coding Agent') + tab('app', 'Looply App') + '</nav>' +
      '<div class="seg" role="group" aria-label="' + T('语言', 'Language') + '">' + seg('lang', 'zh', state.lang, '中文') + seg('lang', 'en', state.lang, 'EN') + '</div></header>' +
      '<div class="lay"><nav class="pn toc" aria-label="' + T('本页目录', 'On this page') + '"><p class="toc-h">' + T('本页目录', 'ON THIS PAGE') + '</p>' +
      secs.map((s) => '<a href="#' + s.id + '"><span class="n">' + s.n + '</span><span>' + esc(s.title) + '</span></a>').join('') + '</nav>' +
      '<main class="doc"><section class="pn hero"><h1>' + esc(hero.title) + '</h1><p class="tx">' + esc(hero.lead) + '</p>' +
      (hero.showAgent ? '<div class="pick"><span>' + T('对话示例显示为', 'Show conversations as') + '</span><div class="seg" role="group" aria-label="' + T('对话示例显示为', 'Show conversations as') + '">' + seg('agent', 'claude', state.agent, 'Claude Code') + seg('agent', 'codex', state.agent, 'Codex') + '</div></div>' : '') + '</section>' +
      secs.map((s) => '<section class="pn sec" id="' + s.id + '"><p class="eb">' + s.n + '</p><h2>' + esc(s.title) + '</h2>' + s.blocks.map((b) => block(b, z, cx)).join('') + '</section>').join('') +
      '<p class="foot">' + T('所有仓库、人名和 PR 都是虚构的样例数据。截图来自 Looply Desktop 的真实界面。', 'All repositories, people and PRs are fictional sample data. Screenshots come from the real Looply Desktop app.') +
      ' <a href="https://github.com/looply-dev/looply-v1-release/releases">' + T('下载 Looply', 'Download Looply') + '</a></p>' +
      '</main></div></div>';
  }

  function copy(id) {
    const b = [].concat(agentPage(state.lang === 'zh').secs, appPage(state.lang === 'zh').secs).flatMap((s) => s.blocks).find((x) => x.isCmd && x.id === id);
    if (!b) return;
    const done = (mode) => {
      state.copied = id; state.mode = mode; render();
      if (mode === 'manual') selectText(id);
      clearTimeout(ct);
      ct = setTimeout(() => { state.copied = ''; state.mode = ''; render(); }, mode === 'ok' ? 2000 : 6000);
    };
    const manual = () => {
      selectText(id);
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      done(ok ? 'ok' : 'manual');
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(b.text).then(() => done('ok'), manual);
    else manual();
  }
  function selectText(id) {
    const el = document.getElementById('cmd-' + id);
    if (!el) return;
    const r = document.createRange(); r.selectNodeContents(el);
    const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
  }
  function scrollToHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    const el = id && document.getElementById(id);
    if (el) el.scrollIntoView({ block: 'start' });
  }

  document.addEventListener('click', (e) => {
    const t = e.target.closest('button');
    if (!t) return;
    if (t.dataset.page) {
      state.page = t.dataset.page; save(); render();
      if (SEC_PAGE[location.hash.slice(1)]) history.replaceState(null, '', location.pathname + location.search);
      document.getElementById('top').scrollIntoView({ block: 'start' });
    } else if (t.dataset.lang) {
      state.lang = t.dataset.lang; save(); render();
      const p = new URLSearchParams(location.search);
      if (p.has('lang')) { p.set('lang', state.lang); history.replaceState(null, '', location.pathname + '?' + p + location.hash); }
    } else if (t.dataset.agent) {
      state.agent = t.dataset.agent; save(); render();
    } else if (t.dataset.copy) {
      copy(t.dataset.copy);
    }
  });
  window.addEventListener('hashchange', () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (SEC_PAGE[id] && SEC_PAGE[id] !== state.page) { state.page = SEC_PAGE[id]; save(); render(); }
    scrollToHash();
  });

  render();
  if (location.hash) requestAnimationFrame(scrollToHash);
})();
