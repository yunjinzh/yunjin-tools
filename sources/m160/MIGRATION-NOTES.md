# 同步说明

来源为南序住宅保存版本 1，提交 `884f1b3c2261583da9df53daa72cca25a8f0ac2b`。原始代码、生成模型、材质、许可及上游截图记录均按源提交保留。

按仓库所有者“不复制用户上传数据”的要求，未归档 `assets/floorplan-reference.png` 及其 `dist/assets/floorplan-reference.png` 副本。这两个文件是原 README 标注的用户上传户型图。排除路径保存在 `sync/config.json`，后续导入同一项目时仍会排除，原文件及原站访问权限保持不变。

Pages 的“原始户型图”操作改为打开[原站](https://nanshu-apartment-431.yunjinzh.chatgpt.site)，不从原站复制或代理该图片。部署适配只在 `web/m160/viewer.js` 中，`sources/m160` 中的原始 JavaScript 未改写。

先运行 `python scripts/restore_assets.py m160` 恢复已归档的去重资源。可直接复用本目录 `dist` 静态产物，并用 `scripts/package_nanshu.py` 生成不包含原图的发布版本。原构建脚本假定原图存在；如需按上游流程重新构建，须在自己有权使用的本机工作副本中补齐该文件，完成后仍需排除原图再发布。上游截图和测试记录不等同于本次同步验收记录。
