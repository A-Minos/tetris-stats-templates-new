# Tetris Stats Templates

[Tetris Stats](https://github.com/A-Minos/nonebot-plugin-tetris-stats) 使用的图片渲染模板

`npm run generate` 在 `.output/public/` 生成两个入口：

- `render.html?v=<模板版本>#/<页面路由>?data=<sha256>` 用于截图。后端在入口同目录的 `data/<sha256>.json` 提供页面数据对象。切换成绩时只改 `#` 后的片段；模板更新时改 `v` 重新加载。
- `index.html` 保留 Jinja 的 `{{ data | tojson }}`，供旧后端注入 JSON 字符串及生成静态预览。

等 `document.documentElement.dataset.rendered === location.hash` 且 `#content` 存在后再截图。数据加载或校验失败时，`#content` 显示对应请求的诊断；下次导航可以继续渲染。

本地预览运行 `npm run dev`，打开 `/#/dev/help` 等开发页面。
