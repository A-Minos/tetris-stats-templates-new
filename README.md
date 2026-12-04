# Tetris Stats Templates

[Tetris Stats](https://github.com/A-Minos/nonebot-plugin-tetris-stats) 使用的图片渲染模板

截图首次加载时从 `window.__DATA__` 读取 JSON 字符串。连续渲染同一页面时，后端可调用 `await window.__TETRIS_RENDER__(data)` 传入新的 JSON 字符串，重新挂载当前页面。
