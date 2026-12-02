# 盘古 SDL-A1/100 · 钻机交互学习手册

- 原项目：`appgprj_6b0f7cdda5648191820aaf14401b84da`，已发布第 1 版。
- 保存版本：`appgprj_6b0f7cdda5648191820aaf14401b84da~appgver_9d0802a383dc8191b0fa1fb3fa250048`。
- 原始提交：`c17aa5c53842702ca422d49e856873faffe53aad`。
- [原站](https://pangu-drill-atlas.yunjinzh.chatgpt.site) / [Pages 入口](https://yunjinzh.github.io/yunjin-tools/apps/m165/index.html)。

保存提交仅含 `dist` 静态运行文件，没有独立开发构建工程。原始 JavaScript、教学文字、压缩 GLB 模型、示意标识和六张渲染图版按原样归档；Three.js r160 的 MIT 许可保留在 `viewer.js`。模型包含 53 个部件节点及 10 张内嵌标识纹理，纹理与独立 `assets/*.png` 文件逐字节一致。

用户上传的 `dist/photos/ref1.jpg`、`ref2.jpg`、`ref3.jpg` 不归档；精确路径登记在 `sync/config.json`，同时在源码及网页复制前排除。公开版资料索引用按钮直接打开原站，避免统一运行时把普通原站链接重写为当前模块；沿用原站访问权限，不从原站读取或代理这些照片。平台配置 `.openai/hosting.json` 也不迁移。

`web/m165/app.js` 适配动态资源地址、图片匿名跨域加载、原站实拍入口和操作指南文字。原始模型、运动关系、自测与厂家资料链接保留；公开页面不宣称有独立离线下载文件。成绩保存在当前浏览器的模块命名空间，原站个人记录未迁入。

恢复去重资源并重建公开副本：

```bash
python3 scripts/restore_assets.py m165
python3 scripts/prepare_pangu_drill.py --source sources/m165/dist --output /tmp/pangu-drill-web
```

`CHROMIUM_PATH=/usr/bin/chromium node tests/pangu-drill.mjs` 验证桌面与 390px 触控视口、无 WebGL 的兼容渲染、观察操作、部件搜索、拆解与剖切、四段动画、答错反馈及成绩保存、图版与原站跳转。`APP_URL` 指定真实 Pages 根入口；线上检查不替换资源。模型比例、内构和运动行程为原项目教学示意，不用于实机尺寸、操作规程或制造验收；未验证真实手机 GPU 性能。
