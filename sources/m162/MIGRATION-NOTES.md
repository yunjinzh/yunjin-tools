# 同步说明

本目录保留「地铸 Terraforma · 地景模型工作台」已保存并成功发布的第 2 版，对应提交 `3686411995a7f7a945ab22c47de2280f0c5fb7e8`。原入口为 https://terraforma-relief-lab.yunjinzh.chatgpt.site ，原站访问范围未改变。

该提交只提供静态 `dist/`，没有独立开发构建脚本或 README。本次归档全部 35 个运行文件的原始字节，排除平台托管配置。较大的图片按 `migration-assets.json` 去重到仓库 `assets/`；在仓库根目录运行 `python scripts/restore_assets.py m162` 可恢复原路径，随后通过 HTTP 静态服务器打开 `dist/index.html`。Worker 与 WebAssembly 需要正常的 HTTP 资源加载，不应直接用 `file://` 打开。

保存版内置曼哈顿下城与富士山样区、初始城市网格、纽约矢量底图、Natural Earth 全球概览和数据来源说明。第二版支持自动、OpenFreeMap、VersaTiles 与内置底图切换；外部街道服务失败时显示内置地图状态并提供重试。其他地区的地名查询、建筑轮廓和高程仍依赖 OpenStreetMap、Nominatim、Overpass 与 Mapzen/AWS Terrain Tiles。数据缺失或服务中断可能产生说明、降级为地形或停止生成，界面保留上一次成功的模型。原始数据归属和 Third-party 许可均保留，详见界面“数据来源”与 `dist/vendor/*-LICENSE.txt`。

发布适配在 `web/m162/app.js` 的资源解析函数中调用统一 Pages 路径映射，以支持动态样区缩略图。另在 `geometry.js` 中将矩形边界尺寸对齐到地形底板使用的 Float32 精度，修复部分矩形选区在布尔裁切后产生极薄边界面、序列化时合并为非流形边的问题。原有闭合检查、建筑间隙回退、Worker、WebAssembly 和导出代码均保留，未绕过网格验证。原始源码字节未改动。恢复资源后可运行：

```bash
python scripts/prepare_terraforma.py --source sources/m162/dist --output /tmp/terraforma-web
```

3MF 导出保存毫米单位及单色材质，二进制 STL 使用毫米坐标。闭合网格与尺寸检查不能替代实际切片和打印验收；建筑轮廓、估算高度和采样地形也不代表测绘或施工精度。本次没有导入密钥、数据库、用户上传文件或浏览器资料。
