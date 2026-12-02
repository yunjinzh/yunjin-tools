# 跳蛋糕 · Cake Hop 同步说明

原项目 `appgprj_6b101012c0e4819182c4034f8a0b9736` 第 1 版，对应源提交 `468421f2e497a5041ef327ccd685f381c2bcace7`。原入口：https://cake-hop-sugar-isles.yunjinzh.chatgpt.site 。

保存提交提供五个静态运行文件，没有单独的开发构建工程或项目说明。`dist/art.js` 绘制角色、蛋糕和图标，`dist/game.js` 实现 Canvas 游戏、Web Audio 音效及本机进度；`dist/island.webp` 是像素风景背景。没有后端、数据库或外部 API 依赖。

五个运行文件均按原字节归档；背景图片按仓库规则去重，路径记录在 `migration-assets.json`。运行 `python3 scripts/restore_assets.py m166` 可恢复原目录，再通过 HTTP 静态服务器打开 `dist/index.html`。发布副本没有游戏逻辑改动，统一构建添加子路径支持与模块存储隔离。

自由模式、逐关挑战、每日任务、金币和碎片兑换及换装沿用原实现。每日任务按设备本地日期轮换。存档保存在当前浏览器，原站与 Pages 的个人进度不会自动互通；没有迁入原站用户存档、浏览器资料或平台配置。

`tests/cake-hop.mjs` 使用真实键盘、鼠标及模拟触控检查跳跃、落点奖励、失败重试、关卡解锁、暂停、换装、商店、每日任务与存档回读。设置 `APP_URL` 可检查真实 Pages 入口；公开入口检查不替换线上资源。触控检查使用 390px Chromium 模拟视口，不代表全部实体设备的性能验收。
