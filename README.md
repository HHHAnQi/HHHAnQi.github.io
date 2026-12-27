# anqi. · V2.2 首页预览

此分支保留 V2.1 作为默认首页。V2.2 是单独的设计预览，未替换线上网站。

| 版本 | 保存位置 | 固定快照 | 首页入口 |
| --- | --- | --- | --- |
| V2.1 线上版 | [main](https://github.com/HHHAnQi/HHHAnQi.github.io/tree/main) | [v2.1.0](https://github.com/HHHAnQi/HHHAnQi.github.io/tree/v2.1.0) | [线上主页](https://hhhanqi.github.io/) · [源码](src/pages/index.astro) |
| V2.2 预览版 | [preview/v2.2](https://github.com/HHHAnQi/HHHAnQi.github.io/tree/preview/v2.2) | [v2.2.0-preview.1](https://github.com/HHHAnQi/HHHAnQi.github.io/tree/v2.2.0-preview.1) | [预览文件](public/versions/v2.2/index.html) · [手机截图](docs/versions/v2.2-mobile.png) |

| V2.1 · 插画首屏与倾斜卡片 | V2.2 · 产品案例、论文与互动实验 |
| --- | --- |
| ![V2.1 desktop](docs/versions/v2.1-desktop.png) | ![V2.2 desktop](docs/versions/v2.2-desktop.png) |

## 本地对照

切换到 `preview/v2.2` 后可直接用浏览器打开 `public/versions/v2.2/index.html`。保留目录结构以载入样式、脚本和原有插画。直接打开文件时，详情链接指向线上站点。

也可以用 Node 22 构建完整站点并对照两个版本。

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

- [V2.1 本地首页](http://127.0.0.1:4321/)
- [V2.2 本地预览](http://127.0.0.1:4321/versions/v2.2/index.html)

## 版本范围

- V2.2 的 [HTML](public/versions/v2.2/index.html)、[CSS](public/versions/v2.2/home.css) 和 [交互脚本](public/versions/v2.2/home.js) 独立维护。Astro 构建时会原样复制到 `dist/versions/v2.2/`。
- 新版使用 KiwiRAG 示例展示引用追溯。问答和保留期限是演示数据。两篇论文沿用 V2.1 的资料。Creative Lab 支持调色、暂停和减少动态效果。
- About 为简短介绍。Email 与 CV 保留提示，未添加私人信息。预览仅含浅色首页，内页继续使用 V2.1。
- [新版回归测试](tests/home-v22.spec.ts) 与原测试一起执行。后续迭代可继续提交到预览分支并创建新标签，保留已发布的标签。此分支不会自动替换 GitHub Pages 的首页。

## 早期版本说明

<details><summary>展开 V1.0 历史记录</summary>

# anqi. — Creative Personal Space V1.0 release candidate

Reference-led personal portfolio, phase one. Astro static pages with selective React hydration and TypeScript interactions. Five routes: Home, Work, Research, Lab and About. Approved portrait and card artwork retained. No backend or real phase-two project/publication content.

## Development
Node 22. After lockfile is staged: npm ci, npm run dev. Checks: npm run check, npm run build, npm test, npm run test:browser (install Playwright Chromium first).

## Hosting
GitHub Pages serves main/root. Root HTML, _astro and public assets are generated release files, not editing targets. Edit src/ and public/ instead. V1.0 uses the verified CI artifact from run 50218848352. Future releases must build, validate and explicitly promote generated assets to main/root; changing source alone does not publish it.

See docs/DESIGN_REFERENCE.md and docs/RELEASE_V10.md.


</details>
