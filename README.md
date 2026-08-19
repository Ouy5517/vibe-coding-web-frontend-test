# vibe coding 网页前端测试

一个以滚动切换和视频关键帧为核心的响应式个人作品集主页。页面包含 Hero、最新项目、项目索引和联系四个全屏章节，并针对桌面端与移动端进行了适配。

![桌面端主页预览](qa/font-hero-desktop.png)

## 功能

- 四段式全屏作品集叙事
- 本地 MP4 背景与章节关键帧同步
- 鼠标滚轮和触摸手势切换
- 响应式导航与移动端菜单
- 中文字体回退和像素字体强调
- 减少动态效果偏好支持
- Vitest 自动化测试

## 网页可视化实现方法

这个页面不是使用 Canvas、WebGL 或 Three.js 绘制，而是采用“视频素材 + HTML/CSS 图层 + React 状态控制”的组合方式完成视觉呈现：

- **React 章节状态**：`src/App.tsx` 将 Hero、最新项目、项目索引和联系区域组织为四个全屏章节，并根据滚轮、键盘和触摸输入切换当前章节。
- **视频分段驱动**：`src/components/VideoBackground.tsx` 使用原生 HTML5 `<video>` 播放本地 MP4；每次切换章节时只播放对应的两秒片段，通过 `currentTime`、`seeked` 和 `requestAnimationFrame` 精确停在目标时间点。
- **静态关键帧衔接**：视频片段结束后切换到对应的静态关键帧图片，降低视频暂停画面的抖动，也让各章节停留状态保持稳定清晰。
- **CSS 图层合成**：页面内容、视频、暗角和文字保护层通过固定定位与 `z-index` 叠加；径向渐变 `mask-image`、线性渐变和暗角让视频中心保持突出，同时提高文字在明暗画面上的可读性。
- **CSS 过渡动画**：章节与内容使用 `opacity`、`transform`、`visibility` 和自定义缓动曲线实现淡入、位移和交叉过渡，没有引入额外动画库。
- **进入视口动画**：`src/components/Reveal.tsx` 使用 `IntersectionObserver` 检测元素进入可视区域，并添加状态类触发 CSS 动画。
- **响应式与无障碍**：媒体查询适配桌面和移动布局，触摸手势支持移动端切换；`prefers-reduced-motion` 会为需要减少动态效果的用户关闭或简化动画。

整体流程可以概括为：用户输入触发章节状态变化 → React 计算目标视频片段 → 视频播放到指定关键帧 → 静态帧接管背景 → CSS 完成内容层过渡与文字可读性保护。

## 本地运行

需要 Node.js 20 或更高版本。

```bash
npm install
npm run dev
```

浏览器打开终端中显示的本地地址。Windows 用户也可以双击 `start-dev.cmd`，然后访问 `http://127.0.0.1:5173`。

## 测试与构建

```bash
npm test
npm run build
```

构建结果会生成在 `dist/` 目录。

## 项目结构

```text
public/assets/       视频和章节关键帧
src/components/      React UI 组件
src/App.tsx          主页面结构与章节交互
src/siteContent.ts   项目数据与页面文案
src/styles.css       页面布局与响应式样式
```

## 部署

这是一个标准 Vite 静态项目，可部署到 GitHub Pages、Vercel、Netlify 或任意静态文件服务器。项目已使用相对资源路径，可直接部署到 GitHub Pages 的仓库子路径。部署前请运行 `npm run build`。

