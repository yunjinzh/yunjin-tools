# 岩心钻探实训室 · XY-4 同步说明

- 原项目：`appgprj_6b0ee34aad048191b29b5c01ab1a4549`，保存并发布 v1。
- 原提交：`5baf3f6f74ebcd0ddd79dae0ecb64f00cb33194b`。
- 原入口：<https://xy4-core-drilling-workshop.yunjinzh.chatgpt.site>，访问权限不变。
- 保存提交只有静态 `dist` 与平台配置，没有独立开发构建工程或 README。保留取得的原始代码、程序生成材质和 Three.js 许可，未修改原 Sites 源仓库。

按仓库规则，以下用户上传的实拍资料及其照片裁片不归档、不参与哈希去重，也不发布到 Pages。精确路径已登记在 `sync/config.json`，后续版本继续沿用。以下均位于原始 `dist/assets/`：

- `photo1.jpg` 至 `photo7.jpg`、`survey.mp4`、`video-poster.jpg`。
- `env-cabinet.jpg`、`env-treebelt.jpg`、`env-weatherwall.jpg`、`env-floor.jpg`、`env-lime.jpg`。
- `dial-a.jpg`、`dial-b.jpg`、`plate.jpg`、`shift.jpg`。

原始 `application.js`、`media.js` 等代码保持原字节；源快照不包含上述影像文件，不能直接当作完整原站运行包。`.openai/hosting.json` 属于平台配置，也不迁入。其余较大运行材质按 SHA-256 去重，路径记录于 `migration-assets.json`。

公开版本通过 `scripts/prepare_xy4.py` 单独适配，保留六个总成的拆解、部件选择、运动关系示意、剖切、标注、五个车间观察位、行走及六题识件练习。照片、视频和影像叠合入口改为打开原站；照片裁片材质改成不含实拍像素的简化材质与明确标注“示意”的表盘、标牌，控制柜采用原有几何示意分支。表盘不代表实物读数或量程。

重建公开版本：先运行 `python scripts/restore_assets.py m163`，再运行 `python scripts/prepare_xy4.py --source sources/m163/dist --output /tmp/xy4-web`。适配不改写源快照。无需依赖安装、服务器端程序、API 密钥或数据库。

浏览器回归：`CHROMIUM_PATH=/usr/bin/chromium node tests/xy4.mjs`。使用 `APP_URL=https://yunjinzh.github.io/yunjin-tools/` 检查真实入口，`OUTPUT_DIR` 指定临时结果目录；可选 `desktop`、`mobile`、`software`。公共检查不替换网络资源。检查覆盖拆解、剖切、动画、漫游、识件评分与保存、原站跳转、390px 布局和禁用 WebGL 的软件渲染；不等同于实机操作培训、厂家装配尺寸核验或真实手机 GPU 性能验收。
