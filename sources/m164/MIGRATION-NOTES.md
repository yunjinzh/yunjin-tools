# 岩序 · 数字孪生教学空间 v1

- 来源项目：`appgprj_6b0f5257aa548191a38270eec6e1cbf8`。
- 保存版源提交：`c2c665617901c0583d7b0a23033f523366d93b5e`。
- [原站](https://strata-twin-classroom.yunjinzh.chatgpt.site)的 v1 发布已成功；其权限与源仓库均未更改。
- 保存提交只有静态 `dist` 和平台配置，没有 README、独立开发工程或上游场景生成脚本。保留 Three.js 许可和可读取的运行代码、模型及教学渲染图。

## 归档边界

依照仓库规则，10 个上传素材或照片裁片不进入公开仓库：`arch/reference.webp`、`arch/room.mp4`、`arch/roomstill.jpg` 以及 `cores/` 下的七张 JPG。原 `specimen.js` 还内嵌六张照片纹理，因此原文件也列入源排除项。`specimen.sanitized.js` 保留原模型与渲染代码，移除照片字节，并采用代码生成的示意颗粒；它是明确标记的脱敏副本，不声称与原文件逐字节相同。其余归档文件与保存提交逐字节一致，去重资源可由 `scripts/restore_assets.py` 恢复。

公开版的现场对照及岩心原照操作打开原站。房间三维行走中的岩心采用简化颜色，近观材质为教学示意；上游生成的教室全景、模型几何、地质层位示意和动态案例保留。模型比例、模拟数值与岩心材料不用于测绘、岩性鉴定或真实取样深度核验。教师换展仍在当前浏览器的隔离数据库内保存，不搬入原站的用户资料。

## 重建

```sh
python scripts/restore_assets.py m164
python scripts/prepare_strata_classroom.py --source sources/m164/dist --output /tmp/strata-classroom-web
```

适配脚本支持原始保存版或本仓库的脱敏副本；输出需为全新目录。`web/m164` 额外适配共享资源地址、图片跨域读取、现场资料入口及材质说明；源码与公开副本分开维护。

浏览器检查使用 `tests/strata-classroom.mjs`，覆盖六处观察点、自由行走、岩心近观、地质剖切、动态案例、课堂答题、换展与作品包，以及手机视口和无 WebGL 的兼容渲染。线上检查必须访问实际 Pages 入口，不替换公共资源。
