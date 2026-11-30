# 同步说明

本目录归档「城与地形 · 三维地景展馆」已保存并成功发布的第 1 版，源提交为 `3ee2fa84d1c937252de96a7e3f612159bb412788`。原入口为 https://landscape-archive-32.yunjinzh.chatgpt.site ，原站访问范围未改变。

原提交只提供静态 `dist/` 与平台托管配置，没有独立构建脚本或开发工程说明。这里保留全部 138 个运行文件的原始字节；大图片与字体按 `migration-assets.json` 去重到仓库 `assets/`，可在仓库根目录运行 `python scripts/restore_assets.py m161` 恢复。平台配置未复制，不包含数据库、凭据或用户上传资料。

展馆含 32 座城市的 64 件图像展品，按 7 个区域或 6 个主题布展。三维场景是可漫游的展厅，展品以模型画面和高清卡片呈现；该版本未提供 64 个独立可旋转、测量或下载的地标三维模型。Three.js 的原 MIT 许可保留在 `dist/three.js` 中。

Pages 的路径适配会改变原离线导出函数依赖的 HTML 字面量，因此发布副本的下载按钮改为预先生成的 ZIP，并为动态展品卡片解析统一资源路径。解压 ZIP 后打开其中的单文件 HTML 可离线参观，图片、字体、样式和脚本全部内置。适配只在 `web/m161/` 中进行，未修改此处的原始脚本。恢复资源后，可运行：

```bash
python scripts/package_landscape_archive.py --source sources/m161/dist --output /tmp/landscape-archive-web
```

离线包 `landscape-archive-offline.zip` 为 34750994 字节，SHA-256 为 `632573a160099685b8afae316806322ae2c83021bed86b27dbe4b4d11c029e94`。原站、Pages 与离线文件均不需要独立后端；本次未导入原站浏览器资料。
