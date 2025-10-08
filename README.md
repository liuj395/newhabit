# 习惯养成/去除网页应用（React + Vite + Firebase）

功能
- 邮箱注册登录（Firebase Auth）
- 添加习惯并标记类型：养成（Build）或去除（Quit）
- 每日打卡，计算连续打卡天数（Streak）
- 连续打卡 ≥ 10 天触发用户等级升级（1~10级，10级最高）
- 习惯列表、详情与进度展示

技术栈
- React + Vite + TypeScript
- React Router
- Firebase Auth + Firestore

本地运行
1) 安装依赖：
   npm install
2) 配置 Firebase：
   - 在 Firebase 控制台创建项目，启用 Email/Password 登录
   - 创建 Firestore 数据库
   - 将 `src/services/firebase.ts` 中的占位配置替换为你的配置
3) 启动开发：
   npm run dev

构建与发布
- 本地构建：
  npm run build
  npm run preview
- GitHub Pages 快速发布：
  npm run deploy
  到仓库 Settings → Pages 选择 gh-pages 分支后即可访问
- 或使用 GitHub Actions 自动部署（示例见下方）

数据模型（集合）
- users
  - id（文档ID = uid）
  - email
  - level（1~10）
  - createdAt（Timestamp）

- habits
  - id
  - userId
  - title
  - type（"build" | "quit"）
  - description
  - streak（连续打卡天数）
  - lastCheckInDate（YYYY-MM-DD）
  - createdAt（Timestamp）

升级规则
- 当某个习惯 streak ≥ 10 时触发升级申请：
  - 用户 level = min(level + 1, 10)
  - 等级最高为 10

安全与域名
- Firebase 前端配置可公开，但建议后续迁移到环境变量方案
- 在 Firebase Authentication → Settings → Authorized domains 添加你的 GitHub Pages 域名（username.github.io）

GitHub Actions（可选）
- 在 .github/workflows/deploy.yml 添加：
```yml
name: Deploy Web
on:
  push:
    branches: [main]
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
      - run: npm ci
      - run: npm run build
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: dist
```

目录结构
```
habit-tracker-web
├─ index.html
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
├─ src
│  ├─ main.tsx
│  ├─ App.tsx
│  ├─ styles.css
│  ├─ components
│  │  └─ HabitCard.tsx
│  ├─ pages
│  │  ├─ Login.tsx
│  │  ├─ Register.tsx
│  │  ├─ Home.tsx
│  │  ├─ AddHabit.tsx
│  │  └─ HabitDetail.tsx
│  └─ services
│     ├─ firebase.ts
│     └─ habits.ts
└─ .gitignore
```

提示
- 如果你的仓库是子路径（username.github.io/repo），部署时可能需要设置 base；默认不设。如果需要，在 vite.config.ts 的 base 改为 '/repo/'。