# 静态适配与运行边界

纯前端 React 模块使用共享 React 19、esbuild、Tailwind 构建，保留原页面及组件逻辑。Next Link/Image/Dynamic 在静态环境中使用等价浏览器组件；没有移除依赖后端项目的身份认证。

构建产物保存在 `web/<编号>/`。生成入口会重写已知本地资源路径，并为 localStorage、sessionStorage 与 IndexedDB 添加模块前缀。跨站迁移无法读取旧域名下的个人数据。浏览器扩展与 Windows 程序不会被描述为 Pages 在线程序。

浏览器加载检查验证页面入口、初始渲染、脚本错误与资源请求；不等同于对每项业务功能、真实设备、Windows 运行、第三方收费接口或大型 GPU 模型做完整验收。

提示词画廊的图片地址在生成卡片前经资源映射解析，避免通过 innerHTML 插入的图片绕过路径适配。原站源码保存在 `sources/gis101`，此修正仅作用于 `web/gis101` 发布版本。

GIS101 工具目录的 `/tools/` 索引及 6 个 HTML 子页面一同迁入。发布版本以站内地址读取索引和页面元信息，避免 HTTPS 页面请求旧站 HTTP 内容；原始网页保存在 `sources/gis101/tools`。

教育政策索引（m143）的 PDF 预览按同源模块文件目录校验地址，兼容统一部署后带子路径的资源 URL。原站第 3 版的相对路径限制仅在 `web/m143/app.js` 中适配，`sources/m143` 保留原源码。移动端单列网格允许子项收缩，使司局列表在自身区域滚动，避免撑宽整页。运行 `CHROMIUM_PATH=/usr/bin/chromium node tests/policy-index.mjs` 检查筛选、正文、附件、PDF 预览、CSV 导出及文件校验值；设置 `APP_URL` 后可检验真实发布站点，测试不会替换线上资源。

该版本的一份 PDF 源文件实际为 33 字节网络错误文本。发布版本已从原记录所指的[高校官方附件](https://jwc.czu.cn/_upload/article/files/f1/7d/46260b9c4611875b50aea408d586/8651856b-7bcb-443d-b0bd-3ab5070303d8.pdf)重新取得 8 页 PDF（1041399 字节，SHA-256：`afd10d175c18ebc048412c8f494e7111b44aa3419f38706eff009ea9e0fc3786`），以正确哈希路径保存；源快照保持不变。

## 语文探险岛（m144）

第 3 版包含四年级上册第一至第四单元，共 16 个关卡、115 个任务。原始源码保存在 [sources/m144](../sources/m144/)，对应源提交 `85109116cb53428f89ead52ef480f0c520cd8877`。在该目录运行 `node scripts/build-content.cjs` 和 `node checks/game-check.cjs` 可重新生成并检查题库、网页与单文件离线版。

发布版本保留原题库和交互，在教师指南增加“下载离线版”入口。下载的 ZIP 内是原始 `dist/offline.html`，解压后可直接在浏览器打开，无联网依赖；ZIP 避免统一站点构建为离线文件注入外部运行时。在线版继续使用既有模块编号和浏览器存储键，保留旧版学习记录；在线、离线和原站的记录分别保存在各自浏览器位置，不自动互通。

## 项目交付协同工作台（m145）

第 1 版源码归档在 [sources/m145](../sources/m145/)，对应源提交 `657fdfb49af9675893911eb206de254f57555d96`。通过[原站入口](https://spatial-delivery-hub.yunjinzh.chatgpt.site)使用完整工具；Pages 提供目录和运行说明页。

该项目通过 Cloudflare Worker 执行记录与附件接口，使用 D1 的 `DB` 绑定保存版本记录、R2 的 `BUCKET` 绑定保存附件，并依赖原平台的身份与访问配置。独立部署时需重新配置这些服务和访问控制；原站的部署身份、数据库内容及用户附件未迁入。

在仓库根目录运行 `python scripts/restore_assets.py m145` 恢复源码中的去重资源，再按[原项目 README](../sources/m145/README.md)安装依赖、配置运行环境、应用 `drizzle/` 中的建表迁移并构建 Worker。`lib/model.ts` 中的内置示例记录和数据库结构文件随源码保留；它们不包含原站运行中新增的记录或上传文件。本次同步验证源码归档和公开目录入口，不代表已在新的后端环境完成部署验收。

## 字野探险队（m146）

当前同步原站第 4 版“字野长路 · 原卡画廊”，含 414 张汉字原卡、8 类场景和 107 段路线。`sources/m146` 保留源提交 `73b7046a6591afdf0c66f74edcf27d9ebd0ab88b` 的代码和资源。先运行 `python scripts/restore_assets.py m146` 恢复去重资源，再按原说明运行 `node test.mjs` 与 `tests/` 中四组检查；静态入口为 `dist/index.html`，离线包构建脚本也随源码保留。

本版在道路上直接显示完整原卡，并增加上一张导航、精确路段预览、暂停与步速恢复、分页图鉴和学习视图返回。动态图片均通过原项目的图片赋值流程加载，由统一运行时解析去重资源地址。发布版本仅在 `web/m146/road.js` 为三维纹理图片启用匿名跨域加载，使 GitHub Raw 上的原卡可安全用于 WebGL；原始源码未作改动。

原始图像、拼音、辨字与谜题逻辑均保留；原项目注明尚未逐张完成教学终审，本次验证不替代内容审校。Pages 上的学习进度按模块保存在本机浏览器，不能自动读取原站进度。

## 镜间造型室（m147）

第 1 版是可运行的二维换装样段，含 2 位成年比例角色、11 类共 58 款矢量装扮、5 个二维场景和 3 张主题邀约。保留原项目对二维姿态、场景和本机存档的说明，不代表完整三维版本已完成。

[sources/m147](../sources/m147/) 保留源提交 `033e1d71d243ca1b4dbfb24e636ecd7db92b9997`。在该目录运行 `python build.py` 生成自包含的 `dist/index.html`，运行 `node engine-check.cjs` 检查状态、撤销重做及存档保护。发布版本直接使用原始静态产物，由统一构建添加模块存储隔离和子路径支持；无需独立后端或外部素材。

PNG 照片与可编辑造型分别导出和保存：竖幅照片为 1080×1350，横幅为 1920×1080；草稿与命名作品保存在当前浏览器。Pages、原站和原始单文件 HTML 的记录不自动互通，原站的个人草稿和作品未迁入仓库。

## 苗苗汉字学习卡核验与交付工作台（m148）

第 1 版源码归档在 [sources/m148](../sources/m148/)，对应源提交 `e531ccc3972ca6bb381129fe89113889f6dc859c`。通过[原站入口](https://miaomiao-card-audit.yunjinzh.chatgpt.site)使用资源清点、分卷核验、卡片复核、问题记录及报告导出；Pages 提供目录与运行说明页。

该项目通过 Cloudflare Worker 的 `/api/ledger` 接口读写 D1 `DB` 绑定中的 `audit_events` 表，保存修订记录并检查并发更新。独立部署需重新配置 Worker、数据库和访问控制，按原项目 README 安装依赖、应用 `drizzle/` 建表迁移并构建。先在本仓库运行 `python scripts/restore_assets.py m148`，可恢复源码中的去重资源。

本次保留源版本自带的卡片预览、资源清单、校验摘要及合并脚本，不读取或迁入原站数据库和个人复核记录。Google Drive 原始交付资料沿用原链接与访问权限；本次源码归档不代表重新核验了外部交付包或完成了新的后端部署。

## 镜间造型室 · 人物化妆与换装（m149）

第 2 版源码归档在 [sources/m149](../sources/m149/)，对应源提交 `5030128be137a23302a1aa2e1bfa40a3a465c714`。这是与 m147 二维互动 Demo 不同的独立项目，包含 5004 项素材参考和 288 项姿势目录，提供选材、收藏、多视角选择、本机搭配保存与后端造型任务。[原入口](https://mirror-atelier-yunjin.yunjinzh.chatgpt.site)保留原有访问范围；Pages 提供目录和运行说明页。

该版本改为对话协作流程：网页提交任务与素材快照，用户在对话中明确请求“处理造型任务”后，才由对话生成图片并回填结果。网页不会自动唤起对话，页面打开时每 6 秒刷新任务状态。Cloudflare Worker 使用 D1 的 `DB` 绑定保存 `makeover_jobs` 任务表，使用 R2 的 `BUCKET` 绑定保存照片和成片；原有本机搭配单独保留。

在支持 `node:sqlite` 的 Node.js 环境中运行 `node scripts/assemble.mjs` 可重新生成 `worker/index.js`，运行 `node scripts/check.mjs` 可用内存 SQLite、R2 适配层和测试图片检查任务去重、用户隔离、认领、取消、重试和图片字节回读。独立部署需配置数据库、对象存储和可信的身份验证，并应用 `drizzle/0000_makeover_jobs.sql`。原实现的代理接口依赖 Sites 仅所有者访问的保护，不能直接开放；原平台的 `.openai/hosting.json` 未归档，原打包脚本需要部署者自己的平台配置。不得为静态托管移除身份校验。

保留原始目录数据、素材来源和许可说明，参考图片仍由原来源站托管；未批量复制第三方原图。原站令牌、任务数据库、用户照片、成片、本机造型与收藏均未迁入。本次同步验证源码、隔离环境中的任务流程和实际 Pages 入口，不认领或处理线上任务，不生成图片，也未部署新的后端。原项目 README 中的真实生图验收是上游记录，不作为本次线上生图验证结果。

## 屿境 · 数字孪生工作室（m150）

第 1 版的完整静态源码保存在 [sources/m150/dist](../sources/m150/dist/)，对应源提交 `b9f57ebd32b661f1e93c58c10921a69cc5d7b17c`。直接通过静态服务器打开其中的 `index.html` 即可运行，无需安装依赖或配置后端。内置 92 个园区对象和 667 项程序化资源，支持环境设置、资源布置、图层编辑、交通仿真及导览编排。

发布版本保持原始场景和编辑逻辑，使用统一运行时隔离本机项目存储。项目 JSON 可用于备份和导入；原站、Pages 和离线文件的草稿分别保存在所在浏览器中，不自动互通。没有迁入原站个人草稿、上传模型或平台配置。

为避免离线导出包含 Pages 的路径适配脚本，网页的“下载离线工作室”改为下载 ZIP，解压后打开其中的 `isle-twin-studio.html`。这个单文件由原始样式和八个脚本内联生成，不需要联网。运行 `python scripts/package_isle_twin.py --source sources/m150 --output /tmp/isle-twin-web` 可在新的输出目录重建静态适配与离线包。当前 ZIP 为 60630 字节，SHA-256 为 `976ebd9338741903e8a867d2ce372d6cc96c48949537da6b0944bc09721807a8`。

运行 `CHROMIUM_PATH=/usr/bin/chromium node tests/isle-twin.mjs` 检查场景编辑、项目导入导出、浏览器存档、关键帧、短片 WebM 与离线包；设置 `APP_URL` 后检查真实 Pages 入口，不替换线上资源。视频检查使用 720p、12 fps 的一秒导览；4K 与长时间导出的性能取决于浏览器和设备，本次不作完整性能验收。

## 京城夜行 · 北京城市漫游（m151）

第 1 版的原始源码保存在 [sources/m151](../sources/m151/)，对应源提交 `3a2476d4c05f95d0376b43803e11381338d23f4b`。静态入口为 `dist/index.html`，通过 HTTP 静态服务器即可运行；也可在源码目录运行 `node server.mjs`，默认地址为 `http://127.0.0.1:4205`。项目自带 Three.js 0.160.1 及其 MIT 许可，场景、车辆、人物和音乐由代码生成，不依赖地图、素材下载或独立后端。

发布版本基于原始 `dist/`，仅在 `web/m151/style.css` 调整低矮横屏触控布局，避免小地图遮挡状态栏；统一构建另加子路径支持和模块存储隔离。游戏包含 11 个程序化地标、5 个故事任务与循环配送、12 盘磁带、5 种涂装及三级车辆调校；地图是北京主题压缩创作场景，不用于现实导航。存档仅保存在当前浏览器，可用游戏内的 JSON 导入导出转移；原站个人进度与浏览器资料未迁入。

在源码目录运行 `node tests/core.test.mjs` 检查存档、导航、碰撞边界和奖励结算。在仓库根目录运行 `CHROMIUM_PATH=/usr/bin/chromium node tests/beijing-nightline.mjs` 检查车辆与游船操作、地图与任务入口、收藏与购买、存档下载和移动布局；设置 `APP_URL` 后检查真实 Pages 入口，测试不替换线上资源。任务入口与核心结算有覆盖，但未在浏览器逐个完成全部故事或完整九门竞速，也不承诺不同设备的帧率。原始 Windows 启停脚本随源码保留，本次 Linux 环境未验证 Windows 运行。

## 仗剑入唐 · 游侠诗行录（m152）

第 1 版源码保存在 [sources/m152](../sources/m152/)，对应源提交 `aa2a6b0e6684cc2f4133fbc1a86446e814ccb204`。原项目用 Python 标准库将 Three.js、MIT 许可、七张 WebP 图片、一段 MP3 和游戏脚本内联进 `dist/index.html`，不依赖后端。它包含三卷六关、路标委托、唐诗选择与排序、登楼、行舟、敲钟和两场护送战斗。进度仅保存在当前浏览器；原站个人进度未迁入。

原始单文件 HTML 为 2411460 字节，SHA-256 为 `dac1df70423516f3d5ac2199375fe438034e9be095e4452974593e0f081911f9`。网页下载按钮返回这份原文件，下载名为 `仗剑入唐_离线版.html`。在仓库根目录运行 `python scripts/package_tang_youxia.py --source sources/m152 --output /tmp/tang-pages`，可生成发布副本和不经过 HTML 路径适配的离线载荷。原素材按哈希存入 `assets/`；若要用原始 `build.py` 重建，应先按源码目录的 `migration-assets.json` 还原素材路径。

运行 `CHROMIUM_PATH=/usr/bin/chromium node tests/tang-youxia.mjs` 检查行卷、关卡交互、战斗、进度保存、移动布局和实际离线文件下载；设置 `APP_URL` 后检查真实 Pages 入口。诊断接口仅用于读取状态，测试不跳过战斗结算或推进模拟时间，也不替换线上资源。不同设备的帧率和长时间运行性能不在本次验收范围内。

## 白模动作工坊（m153）

第 4 版源码保存在 [sources/m153](../sources/m153/)，对应源提交 `0dc2dcf4635e66ee72eee378ea50a8b26fa19de1`。网页标题为“形迹 · 视频转白模”。原项目同时提供浏览器本机处理版和独立服务器版；Pages 使用原始 `dist/` 静态文件，保留 `server-mode.json` 中的 `background: false`，通过浏览器提取人物动作、渲染白模并导出 H.264 MP4。未改变原始应用逻辑，统一构建添加子路径、资源映射和模块存储隔离。

本机版支持视频导入、多人目标选择、暂停续跑、同步对照、逐帧定位，以及背景、画面尺寸和原声设置。最近任务存于当前浏览器的 IndexedDB；关闭网页后暂停计算，再次打开可从已保存进度继续。原站与 Pages 的本机任务不自动互通，原站视频、成片和个人任务数据未迁入。示例视频及白模示例按原项目的 CC BY-SA 4.0 许可保留，依赖许可和模型说明也随源码保存。

第 4 版使用连续蒙皮白模、摄影棚渐变背景和接触阴影，姿态模型更新为 MediaPipe Pose Landmarker Full；导出阶段平滑动作并保留原始轨道。旧版成片可以继续下载，也可明确选择“用新版白模重新导出”。此前的暂停、失败及设置草稿恢复规则继续保留，完整规则见 [workflow-audit.md](../sources/m153/dist/workflow-audit.md)。上游 `node --test tests/*.test.mjs` 的 14 项回归检查通过，包含轨道平滑、场景切换、旧格式兼容、软件渲染及任务状态检查。

新入口“观看示例成片”需要浏览器直接打开视频。GitHub Raw 对 MP4 返回 `application/octet-stream`，因此将原始 `demo-white.mp4` 同时保留在 `web/m153/assets/`，由 Pages 以视频类型提供；文件大小 167763 字节，SHA-256 为 `edb6718b1d3f907fabb5cb15c46761cba8758d6ac793fb783d1745cacef9be4d`。源归档及哈希资源库仍保留对应文件，未改写媒体内容。

“使用说明”内的“下载独立服务器版”提供原始 Linux x86-64 Docker 源码包，大小为 9401937 字节，SHA-256 为 `6f7e6a0df8e3d54a8d5bc6cf78a59e98ea5df57549013efd9565a628b86873e4`。其 36 个文件均与该源提交一致，包中不包含平台身份、数据库或用户上传文件。按原 README 自行部署后，服务器版才支持关页继续处理、任务排队及结果保留；GitHub Pages 不运行该服务器。同步验证下载字节、ZIP 完整性和源码语法；另在隔离 Python 环境和临时任务目录运行上游 `tests/service_lifecycle.py`，通过真实样片转换、重复上传、暂停续跑、排队取消、重启恢复、版本化选人、范围下载及静音重导出检查。未构建或部署 Docker 服务。

运行 `python scripts/restore_assets.py m153` 可还原源码中的五项去重资源，然后通过 HTTP 静态服务器打开 `sources/m153/dist/index.html`。运行 `CHROMIUM_PATH=/usr/bin/chromium node tests/claymotion.mjs` 检查内置 3.44 秒、480×360 的开合跳示例：真实提取 86 帧动作、暂停并刷新后续跑、带原声及静音 MP4 下载与完整解码、设置草稿恢复、还原设置复用原成片、新模型版本、示例视频播放、无效空文件保护、清除任务和移动布局。设置 `APP_URL` 后验证真实 Pages 资源，不替换线上文件。

升级兼容检查使用隔离浏览器生成的 v3 内置样片任务。升级前或临时提供已归档的 v3 网页时，设置 `LEGACY_URL` 为该网页入口、`LEGACY_FIXTURE` 为临时 JSON 路径，运行 `node tests/claymotion-legacy-fixture.mjs`；脚本核对 v3 应用哈希后生成测试夹具。再将同一 `LEGACY_FIXTURE` 传给 `tests/claymotion.mjs`，检查旧 MP4 字节不变、可用新白模重新导出且原始动作轨道未变。这些测试不读取用户现有浏览器资料。浏览器多人选择、10 分钟或大文件处理、所有浏览器和设备的性能不在本次验收范围内。

## 京观 · 北京城市三维漫游（m154）

第 3 版原始源码保存在 [sources/m154](../sources/m154/)，对应源提交 `a13f99ca3b447359b56021fbcb601859f178321a`。首页为五章北京城市空间展，漫游工具移至 `explore.html`；原有带地标、视角、天气等参数的入口会跳转并保留参数。先运行 `python scripts/restore_assets.py m154` 恢复去重资源，再通过 HTTP 静态服务器打开 `sources/m154/dist/index.html`。使用保存版本随附的静态产物，无需独立后端；`tools/` 保留数据加工与离线展映生成脚本，本轮不重新生成地图或影片，也未发布安装包。

发布副本的 `app.js` 和 `panels.js` 将动态照片与背景地址经过统一资源映射；`software.js` 为图片像素读取设置匿名跨域加载，并解析影像清单中的绝对地址。`heritage/field-view.js` 的球形全景和 `urban/facades.js` 的立面纹理也使用匿名跨域加载，以兼容 GitHub Raw 去重资源。`field/survey/survey.js` 对空白字符转义、分隔相邻语句，并通过 URL 设置嵌入参数，避免资源路径重写误改代码、位置说明和原作地址。`heritage/views.js` 限制太和殿正面视角在竖屏下的后退距离，避免镜头进入新增院墙。原始 488 个源码与素材文件保持字节一致，仅排除平台配置。Three.js MIT、OpenStreetMap ODbL、EOX、USGS/NASA、Wikimedia 摄影、CMAB 研究数据及摄影测量模型的来源与许可说明随项目保留。

展映含五段共 54 秒的影片、五张 3840×2160 定帧、章节跳转、播放与暂停、进度控制和实景照片切换。影片来自 Blender Cycles 离线渲染与重投影，不是真实摄影。漫游保留八处原地标并新增钟库胡同与什刹海水岸，支持飞行、步行、近观视角、沉浸模式、时间与天气模拟、区域观察和普通建筑数据查询。实景影像共八组 24 张，其中三张为球形全景。区域建筑采用原项目随附的 2021–2023 年公开研究数据，覆盖与建筑高度推算情况见原来源说明。

摄影测量页提供两个 CC BY 4.0 模型（798 涂鸦墙与长城），支持三维旋转、缩放和各 16 向静态视图回退，保留 GLB 文件下载。另两项后海胡同与故宫麒麟使用原作者在线页面，仅在点击后嵌入；未复制其在线模型，也不承诺第三方服务可用。地图保留 34,478 个 OSM 建筑面、27,161 段道路、区域高程、卫星影像与夜光纹理。多数建筑高度与外观经过概化，各数据年代不同，不能作为实测模型或现实导航。未读取原站数据库、用户上传内容或浏览器资料。

运行 `CHROMIUM_PATH=/usr/bin/chromium node tests/jingguan.mjs` 检查十处目的地、近观视角、24 张实景影像、全景像素渲染、键盘漫游、区域建筑、建筑查询、图层、天气、地图数据下载、移动布局和禁用 WebGL 后的 CPU 三维模式。`node tests/jingguan-exhibition.mjs` 检查五章影片播放与跳转、4K 图片、照片切换、两个模型与实际 GLB 下载、32 张回退视图和移动布局。默认预览为 `http://127.0.0.1:4185/yunjin-tools/`；设置 `APP_URL` 后检查真实 Pages 入口，不替换线上资源，`QA_DIR` 可指定临时结果目录；`QA_PHASE=mobile` 可单独补验移动布局与 CPU 回退，默认执行全套。联网天气和第三方嵌入响应单独记录；全部道路的碰撞边界、所有设备帧率、长时间导览与测绘精度不在验收范围内。

## 墨页 · Markdown 编辑器（m155）

第 2 版的原始单文件源码保存在 [sources/m155/dist/index.html](../sources/m155/dist/index.html)，对应源提交 `1a6ba53b3cfefef4603de38297bd2463cb8f0cf3`。文件为 196801 字节，SHA-256 为 `42f8e8cc91150fd4f7b6a0d085327f77e06bc7b1ab08ea2294fc3d38c736b115`，内含 Marked 17.0.5 及 MIT 许可、样式、脚本和插图；无需安装依赖或独立后端。可通过静态服务器打开，或直接在浏览器打开原始 HTML；本轮验证以 HTTP/HTTPS 网页为准。

发布副本保留实时预览、文稿库、大纲、排版工具、撤销重做、文件导入导出和手机视图。统一构建添加子路径支持及模块存储隔离；`web/m155/index.html` 在接收浏览器原生 `storage` 事件时识别当前模块前缀，使同一文稿在多标签页之间继续同步。保存记录增加所依据的修订号；同时写入发生覆盖时，按被覆盖的修订保留独立副本，并读取当前存储以避免延迟事件显示旧内容。原始源码字节不变，平台配置和原站个人文稿未迁入。原站、Pages 与本地文件的草稿不自动互通，可用 `.md` 文件转移。

Markdown 预览继续将原始 HTML 显示为文本、拒绝 javascript 等不安全协议链接，并用图片说明占位，不请求文稿中的远程图片。浏览器存储不可用时会显示未保存提示，当前文稿仍可下载；清理浏览器数据会丢失本机草稿，应自行保留下载文件。

第 2 版增加山水墨韵、学术手记、瑞士网格、技术蓝图、人文杂志和公众号经典六种风格，支持主题色、字体、字号及行距覆盖、偏好保存与恢复，以及带内联样式的富文本复制。手机可通过排版面板切换风格。复制效果受粘贴目标支持的 CSS 范围影响。

运行 `CHROMIUM_PATH=/usr/bin/chromium node tests/moye-markdown.mjs` 检查示例与大纲、六种风格及偏好保存、原生富文本剪贴板、UTF-8/BOM/CRLF 导入、预览保护、实际下载字节、刷新恢复、排版与撤销重做、文稿管理、双页同步与三轮并发修改、模块存储隔离、390/360/844 像素布局以及存储失败时的文稿保全。默认测试入口为 `http://127.0.0.1:4186/yunjin-tools/`；设置 `APP_URL` 可验证真实 Pages 入口，`QA_DIR` 指定临时结果目录。测试使用隔离浏览器和测试文稿，不读取用户浏览器资料，也不替换线上资源；未覆盖所有浏览器、超大文件性能和真实手机输入法。

## MD Studio · 多风格排版（m156）

Sites 保存版本为第 1 版，原始单文件源码位于 [sources/m156/dist/index.html](../sources/m156/dist/index.html)，对应提交 `316440db5814ee2860bf6014aa68091936714f54`。文件为 216279 字节，SHA-256 为 `abe5880ef7ef39232271d31f2726bc8a6ef35233c90d3987f61f9ce5700fbeb0`，包含 Marked、MIT 许可、样式和应用脚本。发布副本保留原始文件，统一构建添加模块存储隔离；无需依赖安装或后端，平台配置及用户文稿未迁入。

提供十二种文章风格、六种界面配色、实时预览、查找替换、撤销重做、历史快照、图片插入和富文本复制，可导出 Markdown、纯文本和带样式的独立 HTML。原始 HTML 作为文字呈现，外部图片默认不加载；用户可在设置中启用。文稿、偏好和快照保存在当前浏览器，原站与 Pages 不自动互通；原实现不协调多个标签页对同一文稿的写入。

运行 `CHROMIUM_PATH=/usr/bin/chromium node tests/mdstudio.mjs` 检查样式图册、主题、偏好、编辑与查找替换、导入取消及确认、历史恢复、内嵌图片、原生剪贴板、实际导出文件、模块隔离、390/360/800 像素布局及存储失败时的下载。入口和结果目录使用与墨页相同的 `APP_URL`、`QA_DIR` 参数。下载的 HTML 字节在独立空白文档中渲染并比对样式；云端浏览器限制 `file://` 导航，因此本轮不声称完成本地文件打开检查。未覆盖所有粘贴目标、打印成 PDF、超大文稿和真实手机输入法。

## 空间工坊 · 场景与绘图工具（m157）

第 2 版包含地形造景、地理勘景、自然物生成和效果线绘制四个独立工具。原始五个 HTML 保存在 [sources/m157/dist](../sources/m157/dist/)，对应源提交 `563a27142349c5a808b49525234f27f835f1a359`。它们自带脚本、样式和示例数据，无需安装依赖或后端；Pages 直接发布静态文件。

网页中的“下载离线 ZIP”包含对应的原始单文件 HTML，解压后打开。这样可以避免把统一入口注入的运行时路径带入离线文件。运行 `python scripts/package_spatial_suite.py` 可从原始源码重建四个确定性 ZIP 和网页下载链接；该步骤不修改 `sources/`。修改源码版本后需重新打包，再运行统一构建和资源校验。

地形支持配方、笔刷、16 位灰度高度图及 GLB/OBJ/FBX 等导出；自然物支持配方与种子、模型、矢量图和透明 PNG；效果线支持分层 ZIP。地理勘景内置纽约与北京离线样区，其他地点的搜索、建筑和高程数据依赖 Photon、Overpass 和 Mapzen 等外部服务。离线包保留这项联网边界，不保证任意地点都能获取数据。保留 OpenStreetMap、地形数据及 Three.js 的署名和许可；推测建筑高度不等同于测绘结果。

## 祈年殿 · 地景档案（m158）

第 1 版源码保存在 [sources/m158/dist](../sources/m158/dist/)，对应源提交 `207e47cce32f24c102e83b433513137c03f7b2aa`。这是静态 Three.js 建筑沙盘，包含祈年殿、台基、地面、树木的 GLB 与远近细节版本、参考图片和相机配置。先运行 `python scripts/restore_assets.py m158` 恢复去重资源，再通过 HTTP 静态服务器打开 `dist/index.html`；无独立安装或后端步骤。

Pages 保留原图对照、环绕、地面步行、观察点与 78 秒路线导览。GLB 由 Pages 同源提供，参考图片由统一资源映射读取，Three.js 及其许可保留。此次未重建上游三维资产，也未迁入原站用户数据。

## 紫禁城 · 三维故宫（m159）

第 2 版源码保存在 [sources/m159](../sources/m159/)，对应源提交 `779da1e293ede1ad09f5ed03f69dc4d4846c8999`。发布使用保存版本中的 `dist`，包含 2,691,904 个三角面的三片模型、本地 Draco 解码器及 Three.js。运行 `python scripts/restore_assets.py m159` 恢复去重分片，再按[原始 README](../sources/m159/README.md)启动 HTTP 静态服务器；网页代码可用 `npm ci --ignore-scripts --no-audit --no-fund && npm run build` 重建，本次重建的 app.js 与保存版完全一致。

保留 10 个中轴地标、全景、俯视、自由漫游、自动导览、日照和 PNG 截图，新增琉璃瓦、斗拱彩绘、门窗、石栏台阶近景与光影质量开关。完整 GLB 为 44,401,156 字节，SHA-256 为 `65b95c3cb8229619e8a2488ecd34712422941886bb3c7730ad87fcb68156f8ee`。模型是程序化展示级近似，漫游没有碰撞。原 README 提到的 Blender 场景、可编辑贴图、QA JSON、截图与完整工程 ZIP 不在该保存提交中，未重新执行上游 Blender 验收。实际同步范围见[同步说明](../sources/m159/MIGRATION-NOTES.md)；Three.js MIT 与 Draco 的许可说明一并保留。

四个模块的交互回归使用 `CHROMIUM_PATH=/usr/bin/chromium node tests/spatial-architecture.mjs`，覆盖真实下载、配方回读、模型载入、漫游、导览和 390px 移动视口。可追加 `gugong gugong-mobile` 单独检查故宫；软件 WebGL 下等待上限为 180 秒，采用系统减少动画偏好，桌面先检查默认精细光影，再通过原生开关使用流畅光影完成导航。设置 `APP_URL=https://yunjinzh.github.io/yunjin-tools/` 后测试真实入口，线上页面不替换资源。离线 ZIP 检查实际下载字节与原始 HTML 一致，并将解出的 HTML 在独立上下文中运行、检查无需额外资源；不将此检查等同于所有浏览器的 `file://` 行为或真实手机性能验收。

## 南序 · 两室住宅（m160）

第 1 版的原始代码及生成模型来自提交 `884f1b3c2261583da9df53daa72cca25a8f0ac2b`，归档在 [sources/m160](../sources/m160/)。这是单层六空间住宅模型，43.1 m² 为源配置中六个图示面积之和，包含阳台；墙体、家具与日照属于概念细化，不用于施工或精确日照分析。Three.js r170 和相关组件的许可保留在 `THIRD-PARTY-NOTICES.txt`。

本次使用保存版本中的静态 `dist`，保留外观、剖切、平面、房间选择、漫游、时间光照、PNG 截图及 GLB/配置下载。源项目附带的用户上传户型图及其副本不进入公开仓库，已为此项目登记持续生效的源文件排除路径。发布版的原图按钮打开原站，沿用其访问权限；其余原始 JavaScript 保留。详见[同步说明](../sources/m160/MIGRATION-NOTES.md)。

运行 `python scripts/restore_assets.py m160` 后，可用 `python scripts/package_nanshu.py --source sources/m160/dist --output /tmp/nanshu-web` 重建公开静态适配。原始构建脚本要求本地存在原图；本仓库不提供该上传文件。`tests/spatial-architecture.mjs nanshu nanshu-mobile` 验证桌面模式、漫游、剖切设置、夜景、原图入口、实际 PNG/GLB/JSON 下载及手机房间面板和摇杆。PNG 验收使用 2048 长边，不代表已测试所有高分辨率导出或实际手机 GPU。

## 城与地形 · 三维地景展馆（m161）

第 1 版的 138 个静态运行文件来自提交 `3ee2fa84d1c937252de96a7e3f612159bb412788`，归档在 [sources/m161/dist](../sources/m161/dist/)。先运行 `python scripts/restore_assets.py m161` 恢复去重资源，即可用 HTTP 静态服务器打开；该保存提交没有独立开发构建工程。展馆按 7 个区域、6 个主题展示 32 城的 64 件模型画面及高清卡片，三维交互发生在展厅中，不提供独立地标三维模型文件。Three.js r160 的 MIT 许可随原脚本保留。

发布副本为动态卡片解析统一资源路径，并将离线下载改为预制 ZIP。恢复资源后，运行 `python scripts/package_landscape_archive.py --source sources/m161/dist --output /tmp/landscape-archive-web` 可重建适配副本。ZIP 为 34750994 字节，SHA-256 为 `632573a160099685b8afae316806322ae2c83021bed86b27dbe4b4d11c029e94`；解压得到的 HTML 内置 129 张图片、字体和全部代码，原源码保持完整。详见[同步说明](../sources/m161/MIGRATION-NOTES.md)。

运行 `CHROMIUM_PATH=/usr/bin/chromium node tests/landscape-archive.mjs` 检查筛选、搜索、图片查看、漫游、平面图、导览、照明、390px 触控布局及禁用 WebGL 时的 Canvas 回退。设置 `APP_URL=https://yunjinzh.github.io/yunjin-tools/` 后检查真实入口，线上不替换资源；离线检查核对实际下载 ZIP 的字节、CRC、全部图片与字体，再将解出的原样 HTML 通过隔离的本地 HTTP 入口载入全新上下文，断网后验证操作和无额外资源请求。当前托管 Chromium 禁止 `file://`，因此未直接验证该协议，也不代表真实手机 GPU 或全部浏览器的性能验收。

## 地铸 Terraforma · 地景模型工作台（m162）

第 2 版静态运行文件保存在 [sources/m162/dist](../sources/m162/dist/)，对应提交 `3686411995a7f7a945ab22c47de2280f0c5fb7e8`。运行 `python scripts/restore_assets.py m162` 恢复去重图片后，通过 HTTP 静态服务器打开入口即可运行；原提交没有独立开发构建工程。Three.js、Leaflet、fflate、Manifold 与矢量瓦片解码器的许可和本地 WASM 引擎一并保留，无独立后端或 API 密钥要求。

保存版内置纽约与富士山样区，支持矩形或多边形选区、制造参数、分层轮廓预览及 3MF/STL 导出。第二版新增 OpenFreeMap、VersaTiles、内置纽约矢量底图与 Natural Earth 全球概览，支持切换、失败回退与重试；其他区域的地名、建筑与高程仍依赖外部服务，来源和降级情况由原界面说明。发布副本沿用动态资源路径和 Float32 裁切边界修复；可用 `python scripts/prepare_terraforma.py --source sources/m162/dist --output /tmp/terraforma-web` 重建。详见[同步说明](../sources/m162/MIGRATION-NOTES.md)。

运行 `CHROMIUM_PATH=/usr/bin/chromium node tests/terraforma.mjs` 检查两处内置样区、模型重算与取消、选区约束、制造参数、切片预览、两种真实在线底图及内置回退、390px 布局、软件渲染和断网失败时保留旧模型。实际下载的 3MF/STL 另由 Python 独立解析，检查尺寸、单位、三角形、边闭合、方向、体积及两种格式的几何一致性。设置 `APP_URL=https://yunjinzh.github.io/yunjin-tools/` 后验证真实线上文件，不替换远程资源。本检查不代表任意外部地点的数据可用性、地理测量精度、真实手机性能或实际切片打印结果。

## 岩心钻探实训室 · XY-4（m163）

第 1 版来自提交 `5baf3f6f74ebcd0ddd79dae0ecb64f00cb33194b`，原始静态代码与许可保存在 [sources/m163/dist](../sources/m163/dist/)。保存提交没有独立开发构建工程。六个钻机总成支持拆解、部件选择、剖切、标注与运动示意，另有车间漫游和六题识件练习，练习记录保存在当前浏览器。

用户上传的现场照片、视频及其照片裁片共 18 个路径持续排除；原始代码保留，公开版的实拍档案及叠合校核入口打开原站。部分环境和仪表采用简化示意材质，不代表现场读数。先运行 `python scripts/restore_assets.py m163`，再执行 `python scripts/prepare_xy4.py --source sources/m163/dist --output /tmp/xy4-web` 可重建公开适配；详见[同步说明](../sources/m163/MIGRATION-NOTES.md)。

运行 `CHROMIUM_PATH=/usr/bin/chromium node tests/xy4.mjs` 检查桌面教学操作、五个漫游观察位、答错反馈与评分保存、原站跳转、390px 手机布局及 WebGL 禁用时的软件渲染。`APP_URL` 可指定真实 Pages 入口，`OUTPUT_DIR` 指定临时报告目录；线上检查不替换资源。模型比例和内部构造为教学近似，不用于实机参数或装配尺寸核验，也未验收真实手机 GPU 性能。

## 岩序 · 数字孪生教学空间（m164）

第 1 版来自提交 `c2c665617901c0583d7b0a23033f523366d93b5e`，提供六处全景、连续行走、岩心近观、地质剖切、四个动态案例、课堂任务和本机教师换展。保存版只有静态运行文件，无独立开发构建工程；Three.js 许可保留。

10 个上传素材文件及脚本中嵌入的六张照片纹理不进入公开仓库；原照操作链接原站，近观采用示意材质。`sources/m164/dist/specimen.sanitized.js` 为保留模型及渲染代码的脱敏副本，其他允许归档的文件保持原样。运行 `python scripts/restore_assets.py m164` 后，执行 `python scripts/prepare_strata_classroom.py --source sources/m164/dist --output /tmp/strata-classroom-web` 可重建静态适配。详见[同步说明](../sources/m164/MIGRATION-NOTES.md)。

运行 `CHROMIUM_PATH=/usr/bin/chromium node tests/strata-classroom.mjs` 检查主要教学操作、本机换展保存与实际作品包下载、390px 视口及 WebGL 禁用后的软件渲染。`APP_URL` 指定实际 Pages 根入口，`OUTPUT_DIR` 指定临时结果目录；线上不替换资源。模型与案例数据用于教学示意，未验证真实手机 GPU 性能。

## 盘古 SDL-A1/100 · 钻机交互学习手册（m165）

第 1 版来自提交 `c17aa5c53842702ca422d49e856873faffe53aad`，提供整机识读、53 件部件拆解、剖切、四段作业动画及六题识图自测。保存提交只有静态运行文件，没有独立开发构建工程。原始代码、模型、示意标识和六张三维图版归档在 [sources/m165](../sources/m165/)；Three.js r160 的 MIT 许可随脚本保留。

三张用户上传现场照片在源码及网页中持续排除；公开版实拍入口打开原站。发布副本适配动态图片路径和跨域纹理加载，并修正指南中的离线文件表述。恢复去重资源后，运行 `python3 scripts/prepare_pangu_drill.py --source sources/m165/dist --output /tmp/pangu-drill-web` 可重建。详见[同步说明](../sources/m165/MIGRATION-NOTES.md)。

运行 `CHROMIUM_PATH=/usr/bin/chromium node tests/pangu-drill.mjs` 检查桌面与 390px 触控视口、软件渲染、部件与动画操作、答错反馈、成绩保存、图版和原站跳转。`APP_URL` 可指定实际 Pages 根入口；线上不替换资源。模型与运动属于教学示意，本次检查不验证实机尺寸、操作规程或真实手机 GPU 性能。

## 跳蛋糕 · Cake Hop（m166）

当前同步第 3 版「蛋糕山大冒险」，源提交 `2b289fd02dacc0075e1255319ac5260c09c4ac77`。原始六个静态文件保存在 [sources/m166](../sources/m166/)，包括两个背景。运行 `python3 scripts/restore_assets.py m166` 后，通过 HTTP 静态服务器打开 `dist/index.html` 即可运行；没有独立构建工程、后端或外部 API。发布副本仅适配带模块前缀的跨标签页存储事件键；执行 `python3 scripts/prepare_cake_hop.py --source sources/m166/dist --output /tmp/cake-hop-web` 可重建，统一构建继续处理资源路径与存储隔离。

新版改进蓄力反馈、短按保护、键盘与触控布局、弹窗返回和多标签页存档合并，保留攀登、岔路和四种道具，继续使用原存储键和 m166 编号。运行 `CHROMIUM_PATH=/usr/bin/chromium node tests/cake-hop.mjs` 检查玩法、奖励结算、商店与换装、每日任务、旧存档兼容、多标签页同步与存储回退，以及 320px、390px 和横屏布局。`APP_URL` 指定真实 Pages 根入口，`OUTPUT_DIR` 指定临时报告目录；线上检查不替换资源。每日任务按设备本地日期轮换，原站与 Pages 的浏览器进度不自动互通。详见[同步说明](../sources/m166/MIGRATION-NOTES.md)。
