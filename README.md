# Daohan Zhang · Academic Website

独立静态学术主页，支持中英文切换、论文筛选与搜索、引用复制、简历打印。

## 发布到 GitHub Pages

1. 在 `zhangdaohan` 组织下创建公开仓库 `zhangdaohan.github.io`。
2. 将本目录内的文件上传到仓库根目录，确保 `index.html` 位于根目录。
3. 在仓库 Settings → Pages 中选择 Deploy from a branch。
4. 选择 `main` 分支和 `/(root)` 目录，保存。
5. 等待 GitHub Pages 部署完成。预期网址为 https://zhangdaohan.github.io/ 。

无需安装依赖或运行构建。`.nojekyll` 表示直接发布静态文件。

## 更新内容

- `content.js`：论文、作者、年份、期刊、链接、共同一作与通讯作者标记。
- `index.html`：个人简介、教育经历、课程及联系方式；`data-en` 为对应英文。
- `github-theme.css`：绿色导航栏、圆形头像和双栏布局。
- `styles.css`：基础排版、手机样式与打印规则。
- `assets/portrait.webp`：本人照片。
- `cv.html` / `cv-en.html`：中英文简历。

主页论文数据使用 `content.js`，允许按年份筛选；简历原文与排序单独保存在 `cv-source.json`，严格沿用本人提供的 Word。修改简历原始数据后，运行 `node scripts/build-cv.mjs` 生成中英文简历页。普通网页发布无需 Node。

`typography.css` 统一设置中文黑体、宋体、仿宋、楷体层级，英文优先使用 Times New Roman；实际字体使用访问设备上可用的字体。

内容依据本人提供的2026年12月学术简历；中文论文英文标题为说明性译名。引用保留原始题名。原始简历文件未纳入仓库。
