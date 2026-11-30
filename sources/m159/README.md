# 紫禁城 · 三维故宫

可自由查看的故宫三维建筑展示。模型参考故宫博物院公开资料，保留宫城尺度、中轴线、主要殿宇、院落、城墙和护城河。建筑局部尺寸与装饰细节采用程序化近似；它是展示级重建，不是测绘、扫描或官方数字孪生。

## 直接查看

Windows 双击 `启动查看.cmd`。脚本使用 Python 3 启动本地静态服务器并打开浏览器，默认地址为 `http://127.0.0.1:8765/`。重复启动会复用本项目已有服务；端口被其他程序占用时会选择随后可用的端口。

请通过 HTTP 服务查看，直接双击 `dist/index.html` 可能被浏览器的本地文件访问规则阻止加载模型。全部网页资源与模型均在 `dist` 内。

也可以在本目录运行：

```powershell
python scripts/server.py
```

按 `Ctrl+C` 停止在终端启动的服务。双击启动的服务在后台运行，其进程号会打印在启动窗口，日志位于 `output/server-stdout.log` 与 `output/server-stderr.log`。

## 交互

界面提供全景、俯视和自由漫游三种观看方式。

| 操作 | 方式 |
| --- | --- |
| 旋转视角 | 鼠标左键拖动；触屏单指拖动 |
| 缩放 | 滚轮；触屏双指捏合 |
| 平移 | 鼠标右键拖动；触屏双指拖动 |
| 聚焦位置 | 点击建筑列表或地标标签、点击小地图，或双击场景 |
| 漫游平面移动 | `W A S D` 或方向键；手机使用屏幕方向键 |
| 漫游升降 | `Q` 降低、`E` 升高 |
| 漫游加速 | 按住 `Shift` |
| 漫游慢行 | 按住空格 |
| 退出漫游 | `Esc`，或切换到全景、俯视 |

漫游未设置碰撞，可以自由穿过建筑。拖动视角用于转向，移动保持在水平面；升降由 `Q / E` 单独控制。默认步行速度为 3.8 米/秒，按住 `Shift` 为 18 米/秒，按住空格为 1.2 米/秒，便于近距离观察构件。

“自动导览”依次展示中轴线的 10 个地标，每 6.5 秒切换一站，可再次点击暂停。顶部工具可切换地标标签、开启自动环绕，或把当前三维视角保存为 PNG 截图；底部日照滑块用于调节观看光影。截图只包含三维画面，不包含界面与地标标签。

第二版加入琉璃瓦、斗拱、门窗和石材四个细节入口，可直接跳到太和殿相应位置观察，再从当前视角进入漫游。近景距离小于 55 米时自动隐藏地标标签，减少遮挡。光影采用室外天空背景与环境反射、三级联阴影和 GTAO 接触暗部；“精细光影 / 流畅光影”开关控制 GTAO，截图会包含当前后处理效果。日照拖动时实时改变直射光，松开滑块后更新天空环境。

## 修改网页

需要 Node.js 与 npm。在本目录运行：

```powershell
npm install
npm run build
python scripts/server.py
```

`src/main.js` 是交互代码，`src/rendering.js` 管理环境光、级联阴影和后处理，构建结果为 `dist/app.js`。Three.js 与其他网页依赖打包在本地构建中，无需在观看时访问公共 CDN。

## 模型文件

- `output/forbidden-city.glb`：完整 glTF 二进制模型，1 单位为 1 米，Y 轴向上，可导入 Blender 或其他三维引擎。
- `dist/assets/model-manifest.json` 与 `forbidden-city.part*.bin`：网页使用的分片模型及 SHA-256 清单，浏览器加载后还原完整 GLB。
- `output/forbidden-city.blend`：可在 Blender 中继续编辑的源场景。
- `scripts/build_palace.py`：程序化建模脚本。
- `product-facts.md`：尺度依据、官方资料链接与近似范围。

本版包括 218 座程序化建筑、2,691,904 个三角面、186 个几何批次、20 种材质和 60 张嵌入贴图。完整 GLB 为 44,401,156 字节，采用 Draco 压缩；网页分为三片加载，每片最多 16 MiB，并在还原前进行 SHA-256 校验。Draco 解码器随网页资源一起提供，无需在观看时访问公共 CDN。

全场基础 QA 与四个近景区域的真实 2 毫米共面检查均已通过；全城逐对空间检查未执行。详细范围、接受的警告和浏览器复核状态见 `VALIDATION.md` 与 `output/model-statistics.json`。没有进行手机实机或跨设备帧率基准测试。

该仓库的 28 个 Blender skills 已安装到 `C:\Users\Administrator\.codex\skills\blender-*`；[原仓库](https://github.com/EL4CTEO/blender-skills)标注要求 Blender 5.2 LTS 及更新版本。本项目使用当前机器的 Blender 2.83 对适用建模与导出流程进行了兼容适配，未声称原仓库脚本在旧版本上全部通过。

可使用本机 Blender 重建模型：

```powershell
blender --background --factory-startup --python scripts/build_palace.py
python scripts/prepare_model_assets.py
```

重建几何和程序化贴图需要 Blender 的 `bpy` 与 `numpy`，本机 Blender 已提供。单独在普通 Python 中生成贴图可运行 `python -m pip install numpy`，然后运行 `python scripts/palace_materials.py --generate-only output`。本版 PNG 由标准库写出，不要求 Pillow；如果使用 Pillow 二次处理贴图，可另行安装 `Pillow`。`output/pbr-textures` 保留可编辑的底色、OpenGL 法线、ORM、粗糙度与 AO 图片；已有 `.blend` 场景也可直接打开修改，无需先重新生成贴图。

模型导出后，`prepare_model_assets.py` 会保存并校验完整 GLB，生成每片最多 16 MiB 的网页分片及校验清单，全部 SHA 校验通过后才移除 `dist` 中的整文件。完成 QA 和浏览器验证后，可运行 `python scripts/package_delivery.py`，生成上一级目录中的 `三维故宫-完整工程.zip`。打包仅依赖 Python 标准库，包含网页、源码、完整 GLB、Blender 场景、源贴图、统计和验证图片，排除依赖目录、Git 元数据、旧版文件与缓存。压缩包会核对完整 GLB 统计、分片 SHA 并通过 ZIP CRC 检查后再替换最终文件。

浏览器需要支持 WebGL 2。大型模型的首次加载和近景渲染耗时取决于设备性能。

