# 水浒世界 · 梁山聚义

[入寨巡游](https://mangooding.github.io/SHUIHU/#lake)　·　[梁山舆图](https://mangooding.github.io/SHUIHU/#map)　·　[全员合影](https://mangooding.github.io/SHUIHU/#scroll)　·　[写实合影](https://mangooding.github.io/SHUIHU/#scroll/photo)　·　[人物志](https://mangooding.github.io/SHUIHU/#book)　·　[江湖关系谱](https://mangooding.github.io/SHUIHU/#book/林冲/武松)　·　[下载高清群英图](art/scroll.jpg)

[![暮色里，武松、宋江、林冲、鲁智深、李逵同立船头](art/banner.webp)](https://mangooding.github.io/SHUIHU/)

沿着芦花荡里的一条水路，过水军寨、金沙滩，登上忠义堂。也可以留在船头，点一点林冲，看看风雪山神庙前后，他遇见过哪些人。

《水浒世界》按百二十回本编目，收录 **706 人**，包括 36 天罡、72 地煞与 598 名山寨故旧、家眷、官吏、市井人物及各路人马。两份人物表共记 **1,634 条有方向的关联**，同一对人物可以从双方各记一笔。原著只写到一同列阵的人，卡里会保留“同阵”等说明。

## 怎样看

- 在[序幕](https://mangooding.github.io/SHUIHU/)点船上的五人或下方头像。点「入寨巡游」会同时开启 72 秒器乐配乐，右上角声波可开关声音。
- 水寨采用实时三维模型。六景各 12 秒，拖动环视，滚轮或双指缩放，点「复位」恢复默认视角。按空格或点播放键可继续巡游。浏览器未提供 WebGL 时，保留平面导览和人物入口。
- [梁山舆图](https://mangooding.github.io/SHUIHU/#map)按第 11、20、58、60、71、83、120 回绘制七期地图，默认展示排定座次时的六关八寨。点地名读故事，点头像看人物，点「复制链接」可分享当前地点。滚轮或双指缩放，放大后拖动查看。
- 比较同一处的变化，可以从[三山聚义时的东路酒店](https://mangooding.github.io/SHUIHU/#map/58/eastInn)切到「排定座次」。两期都有这处酒店，题签会保持选中。各期只标与当回相关的地点，未标出不代表建筑已经消失。山势、间距和虚线水路均为情节示意，末回半透明的三关只在梦中出现。
- [忠义堂前的写实合影](https://mangooding.github.io/SHUIHU/#scroll/photo)是 AI 生成的梁山群像。点前排的扈三娘、武松、鲁智深、吴用、宋江、卢俊义、林冲、李逵，或后排的关胜，可以翻阅对应人物卡。在线可保存[无标记 PNG 原图](art/zhongyitang.png)，离线可打开原图。其他入镜人物没有逐一指定姓名。
- 切回「手绘长卷」可查找全部 706 位人物。两幅合影都可以平移、放大和保存。放大后停留片刻，画面会载入附近人物的原图，重新排印姓名。按姓名、绰号、星号或座次搜索，点选结果定位到画中人，再点画像开卡。键盘可用上下键选人，按回车定位，再按回车开卡。
- [人物志](https://mangooding.github.io/SHUIHU/#book)能查姓名、职司和事迹，也能输入「豹子头」「林教头」或「第六席」定位林冲。每张卡在画像旁都有一篇人物小传，点「原著选读」可以回到相关章回。小传含人物结局，内容以百二十回本为准。点「保存卡片」可下载附画像、小传和回目的 PNG。
- 点关系图上的任意一人继续查阅，箭头「←」标出从对方条目补入的关系。左右方向键或在画像上横滑可换人，Esc 关卡。复制链接可直接分享某一位，例如[鲁智深](https://mangooding.github.io/SHUIHU/#book/鲁智深)。
- 点人物卡上的「查关系」选另一人，或从人物志打开[林冲和武松的关系谱](https://mangooding.github.io/SHUIHU/#book/林冲/武松)。两人都和鲁智深有交集，点路径旁的箭头，还能看到经由柴进的一条线。点画像可查阅沿途人物，返回时保留原路径。复制链接可分享指定的路径。
- 关系谱只沿已收录的条目查找，允许从任一端出发，列出经过人数最少的路径。每段连线标明原有关系。间接关联不代表两人相识，查不到路径也只说明当前记录有限。
- 合影把不同回目和阵营的人物画在一起，属于跨时空合绘。无法辨明个体的众军、百姓，以及只用于典故和赞诗的古人未逐一收录。不同版本在姓名和出场上有异文，名录仍有补遗空间。

## 本地运行与校订

下载或克隆后直接打开 [index.html](index.html)，也可在项目根目录运行 `python -m http.server 8000`，访问 `http://localhost:8000`。常规浏览无需安装依赖。站内画面、字体和配乐均取自本仓库，点回目链接会转到维基文库。

| 文件 | 内容 |
| --- | --- |
| [stars.json](data/stars.json) · [support.json](data/support.json) | 按座次排列的好汉及配角，含异名、身份、小传、回目和关系 |
| [星宿来源](research/星宿来源.md) · [配角来源](research/配角来源.md) | 底本、代表回目与命名规则 |
| [原画与配乐](research/原画与配乐.md) | 美术提示词、好汉造型与配乐说明 |
| [舆图内容](data/atlas.js) · [地图交互](js/atlas.js) · [地图图层](js/map-art.js) | 七期地图、地点与人物、关寨和船只绘制 |
| [lake.js](js/lake.js) | 山水、建筑、风帆、倒影、运镜与手势 |
| [connections.js](js/connections.js) | 两人关系查询、等长路径与人物跳转 |
| [portraits.js](js/portraits.js) · [group.js](js/group.js) | 肖像分卷加载、合影排布和点击定位 |

修改 JSON 后运行 `node tools/catalog.cjs`，它会校验人名、小传重复情况和关系并重建浏览器使用的 `data/cast.js`。替换好汉原画或天幕后运行 `node tools/offline.cjs`，为直接打开网页的浏览器重建本地贴图包。运行 `node tools/portraits.cjs` 核对图册与名录是否一一对应，并检查是否有完全相同的肖像文件。名录或肖像变动后，在装有 Playwright 和 Chrome 的环境运行 `node tools/scroll.cjs` 重建 `art/scroll.jpg`，以保持合影和定位坐标一致。

欢迎在 [Issues](https://github.com/mangooding/SHUIHU/issues) 附上版本和回目补正人物。

## 制作与许可

序幕、山水、舆图底画和 706 位人物的肖像由 ImageGen 生成。配乐使用 Sound 生成。形象、地貌和建筑均属艺术演绎。

项目采用 [MIT 许可](LICENSE)。Three.js r160 保留[原 MIT 许可](vendor/THREE-LICENSE.txt)，马善政楷书保留 [SIL Open Font License](type/OFL.txt)。

同系列作品　[地府](https://github.com/mangooding/DIFU)　[人间](https://github.com/mangooding/RENJIAN)　[天宫](https://github.com/mangooding/TIANGONG)
