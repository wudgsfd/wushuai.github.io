# wushuai.github.io

吴帅的个人主页与文章归档，纯静态站点，无服务端、无数据库。

线上地址：https://wudgsfd.github.io/wushuai.github.io/

## 技术栈

| 层面 | 用什么 |
| --- | --- |
| 站点框架 | Astro 7（默认静态输出，未装 adapter） |
| 页面 | `.astro` 单文件组件（模板 + 组件脚本） |
| 交互组件 | Vue 3 + `@astrojs/vue`，全站只有一个 `ArchiveExplorer.vue`（文章搜索与标签筛选） |
| 类型与数据逻辑 | TypeScript（`src/utils.ts`、`src/data/projects.ts`、`src/content.config.ts`） |
| 样式 | 原生 CSS，单文件 `src/styles/global.css`，不依赖任何 CSS 框架或预处理器 |
| 内容 | Markdown，经 Astro Content Collections 解析，Zod 校验 front matter |
| 构建配置 | JavaScript（`astro.config.mjs`，ESM） |
| 辅助脚本 | Python 3（`scripts/generate_og.py`，生成社交分享图） |
| 依赖 | `@astrojs/rss`（订阅源）、`@astrojs/sitemap`（站点地图）、`lucide` 图标集 |
| 部署 | GitHub Actions → GitHub Pages |

语言构成大致是：`.astro` 12 个、`.ts` 5 个、`.vue` 1 个、`.css` 1 个、`.py` 1 个，另有若干 Markdown 内容文件。没有引入任何 UI 组件库、状态管理或后端服务。

## 目录结构

```text
src/
  pages/          路由，文件路径即 URL
    index.astro          /
    writing/             文章归档
    projects/            项目
    about/               履历
    posts/[year]/[month]/[day]/[slug].astro
    feed.xml.ts          RSS
  layouts/        BaseLayout、BlogPostLayout
  components/     Header、Footer、PostCard、ProjectRow、ArchiveExplorer.vue
  content/blog/   Markdown 文章
  data/           项目数据（TypeScript 数组）
  styles/         global.css
  content.config.ts  blog 集合的 schema
  utils.ts        路径、日期、阅读时长
public/           favicon、robots.txt、头像与分享图
scripts/          generate_og.py
```

## 本地运行

需要 Node.js ≥ 22.23.4（Astro 7 的最低要求，低于这个版本 `astro check` 会直接拒绝运行）。

```bash
npm install
npm run dev      # http://localhost:4321/wushuai.github.io/
```

`dev` 和 `preview` 的地址都带 `base` 前缀，少了 `/wushuai.github.io/` 这一段会 404。

构建（先做类型检查再打包）：

```bash
npm run build     # astro check && astro build，产物在 dist/
npm run preview
```

## 部署

推送到 `main` 即触发 `.github/workflows/deploy.yml`：Node 22 → `npm ci` → `npm run build` → 上传 artifact → `actions/deploy-pages`。

仓库的 `Settings → Pages → Source` 必须设为 **GitHub Actions**。设为「Deploy from a branch」的话，GitHub 会用自带的 Jekyll 构建器去解析仓库根目录，而根目录没有 Jekyll 站点，每次推送都会产生一条失败的构建。

站点部署在子路径下，`astro.config.mjs` 里 `base: "/wushuai.github.io"` 与 `build.format: "directory"`、`trailingSlash: "always"` 三者配套使用。若以后改仓库名或绑定独立域名，需要同步修改 `base`、`public/robots.txt` 和 `scripts/generate_og.py` 里的地址。

重新生成默认分享图：

```bash
python scripts/generate_og.py
```
