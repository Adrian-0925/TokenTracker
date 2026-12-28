# 手机端（iOS PWA）

在 fork（`Adrian-0925/TokenTracker`）上给 dashboard 加的移动端入口：`/m`。

## 地址

- 手机端入口：<https://adrian-0925.github.io/TokenTracker/m/>
- 登录页（自动跳转）：`https://adrian-0925.github.io/TokenTracker/login?next=%2Fm`
- manifest：`https://adrian-0925.github.io/TokenTracker/manifest.webmanifest`

## iPhone 上使用

1. 在**电脑端** TokenTracker 里登录你的账号，并打开「设置 → 个人 → 云服务 → 云同步」
   （CLI 用户：`npx tokentracker-cli@latest device-login`，并在 dashboard 设置里打开云同步）。
   云端用量视图需要客户端运行且联网时同步；变化的数据约 15 分钟同步一次。
2. 用 iPhone 的 **Safari** 打开 <https://adrian-0925.github.io/TokenTracker/m/>，
   用**同一个账号**登录。支持邮箱密码 / GitHub / Google。
3. Safari →「分享」→「添加到主屏幕」。
   之后从主屏幕图标进入就是独立窗口（standalone）的手机界面，底部 5 个 tab：
   **用量 / 会话 / 限额 / 排行榜 / 成就**（即原侧边栏的「常规」分组，其他分组不显示）。

## 手机上能看到的范围

| Tab | 同账号云端数据 | 说明 |
|---|---|---|
| 用量 | ✅ | 跨设备聚合的用量汇总 / 日 / 小时 / 月 / 热力图 / 模型明细（`tokentracker-account-*`） |
| 会话 | ❌ | 云端不上传会话记录（隐私设计）。手机端复用官方网页版的「仅本机可看」提示 |
| 限额 | ❌ | 官方网页版同样是「仅本机」提示；云同步会上传限额快照，但上游 UI 未提供云端读取入口 |
| 排行榜 | ✅ | 公开排行榜 |
| 成就 | ✅ | 云端徽章（展示依赖已登录的账号视图） |

注意：免费账号每账号 1 台设备每天一次社区同步；个人 Cloud 订阅可更频繁。无需在本 fork 里改任何云服务。

## 实现（只有 4 处源改动 + 3 个新文件）

- `dashboard/src/components/MobileShell.jsx` + `mobile-shell.css`
  —— 顶部品牌栏 + 账号名/退出按钮，底部 5 tab，iOS 安全区（`env(safe-area-inset-*)`），切 tab 回到顶部。
- `dashboard/src/App.jsx` —— 新增 `/m`、`/m/sessions`、`/m/limits`、`/m/leaderboard`、`/m/achievements`
  五条手机路径，映射到现有的 `DashboardPage / SessionsPage / LimitsPage / LeaderboardPage / AchievementsPage`，
  用 `MobileShell` 包住（不走桌面 `AppLayout`），并沿用原有登录门和云端 account 视图。
- `dashboard/src/main.jsx` —— `createBrowserRouter(..., { basename: BASE_URL })`，让子路径部署（GitHub Pages 的 `/TokenTracker/`）能正常路由。
- `dashboard/vite.config.js` —— `base` 由 `TOKENTRACKER_DASHBOARD_BASE` 注入（默认 `/`，原构建不变）；
  当 base 非根时，构建期把源码里硬编码的根绝对资源字面量（`/brand-logos/*`、`/achievements/*`、`/app-icon.png` 等）加上 base 前缀。
- `dashboard/index.html` —— `viewport-fit=cover`、manifest link、`apple-mobile-web-app-*` 等 iOS 主屏 meta。
- `dashboard/public/manifest.webmanifest` —— PWA manifest（`start_url: ./m`、standalone、图标）。

## 重新构建 / 部署

```powershell
# 在仓库的 dashboard 目录
$env:TOKENTRACKER_DASHBOARD_BASE = '/TokenTracker/'
npm ci --ignore-scripts        # 受限环境下 postinstall spawn 被拒时可跳过；正常环境直接 npm ci
node node_modules\vite\bin\vite.js build
Copy-Item dist\index.html dist\404.html   # GitHub Pages SPA fallback（保留 URL）
New-Item -ItemType Directory dist\m
Copy-Item dist\index.html dist\m\index.html   # manifest start_url（200，而不是 404 回退）
New-Item -ItemType File dist\.nojekyll
```

把 `dashboard/dist/` 的内容推到 `gh-pages` 分支（Pages 源为 `gh-pages` / `/`），
仓库 Settings → Pages 即可访问 `https://adrian-0925.github.io/TokenTracker/`。

> GitHub Pages 对未知路径会返回 `404.html`，React Router 会按当前 URL 继续渲染，所以 `/m/...` 深链可刷新。
