# NIPPONCIV · 日本文明模块

基于 React、Tailwind CSS 与 HTML5 Canvas 的交互式数据可视化应用，将真实日本 47 都道府县的地理、GDP、人口、新干线、产业与文化数据转化为《文明》风格六边形战略地图。模块构建后由 DoggyDad 主站托管在 `/games/nipponciv/`。

## 本地开发

在仓库根目录运行：

```bash
npm install
npm run dev:nipponciv
```

类型检查与构建：

```bash
npm run check:nipponciv
npm run build:nipponciv
```

构建产物写入 `public/games/nipponciv/`，主站执行 `npm run build` 时会先构建本模块，再由 Astro 将其复制到最终的 `dist/games/nipponciv/`。

## 上游 Git 信息

- 源仓库：<https://github.com/datashowme-me/NIPPONCIV>
- 导入分支：`main`
- 导入提交：`0a6246e4d6a3ef27b398bce1d117e31c4e39d3a6`
- 提交标题：`build: configure GitHub Pages deployment`
- 提交作者：`datashowme-me <datashowme@gmail.com>`
- 提交时间：`2026-11-26T21:02:40+08:00`

源码以普通目录导入，未保留上游 `.git`、提交历史或 Git 子模块配置，并移除了未实际使用的模板后端依赖。
