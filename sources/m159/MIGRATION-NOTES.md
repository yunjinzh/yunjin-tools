# 同步说明

本目录归档「紫禁城 · 三维故宫」已保存并成功发布的第 2 版，源提交为 `779da1e293ede1ad09f5ed03f69dc4d4846c8999`。原入口为 https://gugong-imperial-palace-3d.yunjinzh.chatgpt.site ，原站访问范围未改变。原始源码按字节保留，排除平台配置；模型分片按 `migration-assets.json` 去重，运行 `python scripts/restore_assets.py m159` 可恢复原路径。

发布使用保存版 `dist`，网页源码在独立目录通过 `npm ci --ignore-scripts --no-audit --no-fund` 与 `npm run build` 重建，`dist/app.js` 与保存版字节一致。Three.js 与 Draco 均为本地资源；三片模型由 Pages 同源提供，保持清单中的字节和 SHA-256，页面拼接后加载并提供完整 GLB 下载。

完整模型为 44,401,156 字节，SHA-256 为 `65b95c3cb8229619e8a2488ecd34712422941886bb3c7730ad87fcb68156f8ee`，包含 2,691,904 个三角面、186 个几何批次、20 种材质和 60 张嵌入贴图。第二版增加琉璃瓦、斗拱彩绘、门窗、石栏台阶四个近景入口，以及环境光、级联阴影、接触暗部和光影质量切换。已有漫游、地标导览、日照与 PNG 截图继续保留。

原 README 和 VALIDATION.md 提到的 `output/forbidden-city.blend`、可编辑源贴图、几何 QA JSON、验收截图和完整工程 ZIP 未包含在这个保存提交中。本次保留实际取得的建模脚本、网页源码、模型分片和原说明；不声称已取回这些缺失文件，也未重新执行上游 Blender 的全场或 2 毫米几何检查。可从三片完整重建 GLB，但它不能替代缺失的 Blender 工程。

模型为展示级程序化重建，不是官方扫描、测绘或封闭打印模型。漫游无碰撞，光影滑块不是天文级模拟。浏览器检查覆盖选定操作和画面，不代表真实手机性能、全设备兼容或全城任意视角无闪面。许可与模型依据保留在原 README、product-facts.md 及 dist/assets 的许可文件中。
