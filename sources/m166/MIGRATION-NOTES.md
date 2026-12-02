# 跳蛋糕 · Cake Hop 同步说明

原项目 `appgprj_6b101012c0e4819182c4034f8a0b9736` 第 3 版，对应源提交 `2b289fd02dacc0075e1255319ac5260c09c4ac77`。原入口：https://cake-hop-sugar-isles.yunjinzh.chatgpt.site 。

第 3 版改进蓄力回落与安全落点提示、短按保护、键盘与触控操作、暂停和弹窗返回、手机横竖屏布局。原有攀登、岔路、弹簧、火箭、护盾和磁铁保留。商店操作会合并最新存档，通过 Web Locks 或 IndexedDB 事务处理多标签页购买与领奖；存储被浏览器禁止时保留本次打开期间的进度并提示用户。

保存提交包含六个静态运行文件，没有独立开发构建工程或项目说明。六个文件均按原字节归档，包括两个背景；图片按哈希去重，路径记录在 `migration-assets.json`。运行 `python3 scripts/restore_assets.py m166` 可恢复原目录，再通过 HTTP 静态服务器打开 `dist/index.html`。没有独立后端或外部 API 依赖。

发布副本仅适配跨标签页 `storage` 事件的键：统一入口将实际键加上 `yunjin:m166:` 前缀，因此监听器须识别带前缀的事件。原存档读取键 `cakeHopSugarIslesV1` 及格式不变，m166 编号不变；未改动游戏规则或余额合并逻辑。恢复去重资源后，执行 `python3 scripts/prepare_cake_hop.py --source sources/m166/dist --output /tmp/cake-hop-web` 可重建发布副本。原站与 Pages 的个人进度不会自动互通；未迁入原站存档、浏览器资料或平台配置。

`tests/cake-hop.mjs` 使用实际键盘、鼠标及模拟触控检查主要玩法、奖励、商店、每日任务、暂停和存档回读。独立测试上下文中的合成旧格式存档用于兼容性、多标签页购买及往期领奖检查，也检查 Web Locks 不可用时的 IndexedDB 回退和存储被禁用时的行为。设置 `APP_URL` 检查真实 Pages 入口，线上不替换资源。320px、390px 及横屏视口使用模拟 Chromium，不代表实体设备性能验收；每日玩法只检查测试当日任务。
