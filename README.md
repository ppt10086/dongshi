# 动势馆

可玩的前端设计博物馆。每张卡片中央是一个现场：点、拖、悬停、输入、滚动，动效才发生。入口文件是 `index.html`。

馆藏有三扇门，默认落在套装，不再用一排横滑的筛选，也不把沿革放在首页最前面。

- **套装**是主入口。一套是一种完整的视觉与交互语言。首页是套装卡片，不是把全部展品铺成一格。点进一套（地址形如 `#kit/aura`），上面是名字、作者、许可和短说明，下面是这一套的全部构件，仍可一起动手。返回回到套装列表。现在有七套：Aura Clash UI（`data-ac`，12 件）、Sakuga VFX（`data-sk`，11 件）、Rubber Hose UI（`data-hose`，11 件）、Soap Film UI（`data-soap`，8 件）、ScreenBench 微动效（`data-bench`，8 件）、本馆控件（本馆可取用的控件）、本馆研究（薄膜、墨迹、展柜光、珠串、近与远、丝线、挂幅，以及其余不属于控件套装的本馆现场）。
- **品类**跨套装浏览。组件和动效分开；一件若两边都是，两边都会出现。排版、光标、布局、光影与材质、转场、微交互列在「其他品类」里，这一列还会加，不做成一条横滑的芯片。点开一类，卡片上写着它属于哪一套。
- **更新**是馆藏沿革：开馆、挂幅、可取用、Aura Clash、Rubber Hose、Soap Film、ScreenBench。每张卡片仍有入馆日期，「最新」或「新」的标记还在。回来再看时，沿革写出自上次来访后新入馆的件数。来访记录在 localStorage 键 `dongshi-seen-update`。点沿革里的某一批，只留下那一次入馆的展品。

这不是 Sakuga、Aura Clash、Rubber Hose、Soap Film、ScreenBench、X 或 Vercel 的官方站点。Sakuga VFX、Aura Clash UI、Rubber Hose UI、Soap Film UI 与 ScreenBench 微动效作为受邀套装，按 MIT 许可原样陈列。

## 本地打开

在站点根目录（本文件所在目录）运行：

```sh
python3 -m http.server 8742
```

浏览器打开 `http://127.0.0.1:8742/`。不需要构建。

顶栏是套装、品类、更新。标了「可取用」的展品，卡片上写着可以用在什么地方；在品类里，它们归在组件。系统若开启「减少动态效果」，循环和过冲会停住，展品仍可操作。

## 展品

现有 71 件。编号按入馆顺序，不因后来的更新改号。套装上，薄膜、墨迹、展柜光、珠串、近与远、丝线、挂幅归「本馆研究」；迎上来、逐字、下一室、换位、液态、追随、按住确认、焦点环、速度，以及下面的分段到日夜，归「本馆控件」。

### 本馆研究

为本馆写的现场，不依赖第三方运行库。字体是 OFL 的 Fraunces 与 Noto Sans / Serif SC 子集。

| 编号 | 展品 | 展区 | 入馆 | 怎么玩 |
| --- | --- | --- | --- | --- |
| 01 | 薄膜 | 光影与材质 | 2026-11-30 开馆 | 移动光源，点一下偏色。WebGL 着色器。 |
| 02 | 迎上来 | 微交互 | 2026-11-30 开馆 | 指针靠近，按钮迎上前，按下会压扁。可取用。 |
| 03 | 墨迹 | 光标 | 2026-11-30 开馆 | 拖出笔迹；悬停有短尾。可擦掉或换成朱砂。 |
| 04 | 逐字 | 排版动效 | 2026-11-30 开馆 | 字逐个入场，指针推开附近的字。可取用。 |
| 05 | 展柜光 | 光影与材质 | 2026-11-30 开馆 | 高光和倾斜跟着指针。 |
| 06 | 下一室 | 转场 | 2026-11-30 开馆 | 三室切换，印从旧位置走到新位置。可取用。 |
| 07 | 珠串 | 动效 | 2026-11-30 开馆 | 抓住一颗珠子甩出去。 |
| 08 | 换位 | 布局 | 2026-11-30 开馆 | 拖动换位，其余格子让路。可取用。 |
| 09 | 近与远 | 排版动效、动效 | 2026-11-30 开馆 | 在卡片里滚动，近处的字更快。 |
| 10 | 液态 | 微交互 | 2026-11-30 开馆 | 液滴拖尾并进另一侧。可取用。 |
| 11 | 追随 | 布局、微交互 | 2026-11-30 开馆 | 高亮用弹簧追上指针。可取用。 |
| 12 | 丝线 | 动效 | 2026-11-30 开馆 | 拖动线头，或放映。 |
| 13 | 按住确认 | 按钮与反馈 | 2026-11-30 开馆 | 按住直到环走完，提前松开会退回。可取用。 |
| 14 | 焦点环 | 微交互 | 2026-11-30 开馆 | Tab 或点击，同一个环迁过去。可取用。 |
| 15 | 速度 | 动效、微交互 | 2026-11-30 开馆 | 快速拖动后松手，方块记着速度。可取用。 |
| 16 | 挂幅 | 光影与材质、动效 | 2026-11-30 开馆后稍后 | 拖动布面起褶，点一下从那一点提起。受 Jesper Landberg《Cloth Posters》启发，现场为本馆重写。 |
| 28 | 分段 | 布局、微交互 | 2026-11-30 续展 | 滑块用弹簧追上选中的一段。可取用。 |
| 29 | 计数 | 排版动效、微交互 | 2026-11-30 续展 | 加一、减一，或换成另一个数，每一位自己翻。可取用。 |
| 30 | 抄下 | 按钮与反馈 | 2026-11-30 续展 | 把缓动曲线抄进剪贴板，按钮变成「已抄下」。可取用。 |
| 31 | 送出 | 按钮与反馈 | 2026-11-30 续展 | 点一次等环走完，再点回到待送。可取用。 |
| 32 | 日夜 | 按钮与反馈、微交互 | 2026-11-30 续展 | 颜色从按下的地方长出来，在白日和夜间之间切换。可取用。 |

28–32 的现场写在 `js/usable.js`。

### 受邀展出 · Sakuga VFX

作者 Justin Finkelman（[@crtvTeknologist](https://x.com/crtvTeknologist)）。  
仓库：[github.com/finktheartist/sakuga-vfx](https://github.com/finktheartist/sakuga-vfx)  
现场：[sakuga-vfx.vercel.app/gallery](https://sakuga-vfx.vercel.app/gallery/)  
本馆使用的提交：`58e1fae697fde98957d4bdad21e9ae8184bed7bf`  
许可：MIT。版权与许可全文在 `vendor/sakuga-vfx/LICENSE`，来源说明在 `vendor/sakuga-vfx/SOURCE.txt`。组件文件未改。入馆于 2026-11-30 开馆，与前十五件本馆研究同一批。编号仍是 17–27，没有改。

| 编号 | 展品 | 元素 | 文件 |
| --- | --- | --- | --- |
| 17 | 确认与取消 | `sakuga-button` | `button.js` |
| 18 | 拨动 | `sakuga-toggle` | `toggle.js` |
| 19 | 快拖 | `sakuga-slider` | `slider.js` |
| 20 | 勾选 | `sakuga-checkbox` | `checkbox.js` |
| 21 | 改选 | `sakuga-radio` | `radio.js` |
| 22 | 落字 | `sakuga-input` | `input.js` |
| 23 | 滑过去的标签 | `sakuga-tabs` | `tabs.js` |
| 24 | 云跟着走 | `sakuga-progress` | `progress.js` |
| 25 | 五颗 | `sakuga-rating` | `rating.js` |
| 26 | 抹进来 | `sakuga-toast` | `toast.js` |
| 27 | 弹出的注 | `sakuga-tooltip` | `tooltip.js` |

这些控件平时是普通界面，也标了「可取用」。动手时会压扁、过冲，并在同一张画布上画出烟、冲击、飞溅、斩击和拟声字。画布盖在页面最上层，效果可以越过卡片。父级如果 `overflow: hidden`，按钮背后的爆发会被裁掉，所以这些展台和卡片都不裁切。

拟声字和开关的 43 帧由作者用图像模型绘制后放进组件文件。开关文件大约 500 KB，其余每个大约 45 KB。

### 受邀展出 · Aura Clash UI

作者 Justin Finkelman（[@crtvTeknologist](https://x.com/crtvTeknologist)）。  
仓库：[github.com/finktheartist/aura-clash-ui](https://github.com/finktheartist/aura-clash-ui)  
现场：[aura-clash-ui.vercel.app/gallery](https://aura-clash-ui.vercel.app/gallery/)  
本馆使用的提交：5097316240b75a64fe9958ef4700c2f141d59bc3  
许可：MIT。版权与许可全文在 vendor/aura-clash-ui/LICENSE，来源说明在 vendor/aura-clash-ui/SOURCE.txt。aura-clash.js 是作者提供的十二件合集文件，未改。入馆于 2026-11-30 傍晚，编号 33-44。未收录采样音效；库在缺失时用浏览器合成音，本馆默认静音。

| 编号 | 展品 | 元素 | 文件 |
| --- | --- | --- | --- |
| 33 | 一击 | aura-button | button/button.js |
| 34 | 对波 | aura-slider | slider/slider.js |
| 35 | 蓄力 | aura-meter | meter/meter.js |
| 36 | 格挡 | aura-checkbox | checkbox/checkbox.js |
| 37 | 闪步 | aura-toggle | toggle/toggle.js |
| 38 | 斩签 | aura-tabs | tabs/tabs.js |
| 39 | 连招 | aura-input | input/input.js |
| 40 | 追踪 | aura-radio | radio/radio.js |
| 41 | 印成 | aura-hold | hold/hold.js |
| 42 | 切入 | aura-toast | toast/toast.js |
| 43 | 锻入 | aura-dropzone | dropzone/dropzone.js |
| 44 | 劈抄 | aura-copy | copy/copy.js |


### 受邀展出 · Rubber Hose UI

作者 Justin Finkelman（[@crtvTeknologist](https://x.com/crtvTeknologist)）。  
仓库：[github.com/finktheartist/rubber-hose-ui](https://github.com/finktheartist/rubber-hose-ui)  
现场：[rubber-hose-ui.vercel.app](https://rubber-hose-ui.vercel.app)  
本馆使用的提交：`e1f52997ceb4752449deb145b35fa62d5cdd4caa`  
许可：MIT。版权与许可全文在 `vendor/rubber-hose-ui/LICENSE`，来源说明在 `vendor/rubber-hose-ui/SOURCE.txt`。组件文件未改。入馆于 2026-12-01 上午，编号 45–55。

角色为浅色纸面而画，深色底上墨线会看不见，所以本馆把它们放在米色展台上，没有改组件本身。作者原馆的胶片闪烁属于原页面，没有一并收入。

| 编号 | 展品 | 元素 | 文件 |
| --- | --- | --- | --- |
| 45 | 一拍 | `hose-button` | `button.js` |
| 46 | 点亮 | `hose-toggle` | `toggle.js` |
| 47 | 长号 | `hose-slider` | `slider.js` |
| 48 | 自勾 | `hose-checkbox` | `checkbox.js` |
| 49 | 醒来 | `hose-radio` | `radio.js` |
| 50 | 蘸墨 | `hose-input` | `input.js` |
| 51 | 站起来 | `hose-tabs` | `tabs.js` |
| 52 | 升温 | `hose-progress` | `progress.js` |
| 53 | 合唱 | `hose-rating` | `rating.js` |
| 54 | 叮一声 | `hose-toast` | `toast.js` |
| 55 | 一啼 | `hose-tooltip` | `tooltip.js` |


### 受邀展出 · Soap Film UI

作者 Justin Finkelman（[@crtvTeknologist](https://x.com/crtvTeknologist)）。  
仓库：[github.com/finktheartist/soap-film-ui](https://github.com/finktheartist/soap-film-ui)  
现场：[soap-film-ui.vercel.app](https://soap-film-ui.vercel.app)  
本馆使用的提交：`f53664251bb2120ae23b5e78f192240a5ab1830b`  
许可：MIT。版权与许可全文在 `vendor/soap-film-ui/LICENSE`，来源说明在 `vendor/soap-film-ui/SOURCE.txt`。组件文件未改。入馆于 2026-12-01 午前，编号 56–63。

它们为白底而画，深色底上的干涉色和细线会看不见，所以本馆把它们放在白色展台上，没有改组件本身。音效默认关掉。需要 WebGL2。

| 编号 | 展品 | 元素 | 文件 |
| --- | --- | --- | --- |
| 56 | 拉膜 | `soap-slider` | `slider.js` |
| 57 | 吹泡 | `soap-hold-button` | `hold-button.js` |
| 58 | 揭膜 | `soap-pull-refresh` | `pull-refresh.js` |
| 59 | 倒进 | `soap-menu` | `menu.js` |
| 60 | 分出 | `soap-fab` | `fab.js` |
| 61 | 一抹 | `soap-notifications` | `notifications.js` |
| 62 | 合泡 | `soap-tags` | `tags.js` |
| 63 | 旋涡 | `soap-dial` | `dial.js` |

评分星标的无障碍名称由本馆在组件外部改成中文（「一颗」到「五颗」），没有改 Sakuga 的源文件。WebGL 不可用时，薄膜会显示一句说明。

### 受邀展出 · ScreenBench 微动效

作者朝朝（[@DZhao63405](https://x.com/DZhao63405)）。  
仓库：[github.com/xintu1314/screenbench](https://github.com/xintu1314/screenbench)  
现场：[screenbench.dev/studio](https://screenbench.dev/studio/)  
本馆使用的提交：`c1644c1a0f1a38f06dbdef36331a1d59a793f87b`  
许可：MIT。版权与许可全文在 `vendor/screenbench/LICENSE`，来源说明在 `vendor/screenbench/SOURCE.txt`。八件免费运动载荷未改写。只收录开源的八件微动效，没有收入 Pro 动效或多屏风格库。入馆于 2026-12-01 下午。

| 编号 | 展品 | 元素 | 源 ident |
| --- | --- | --- | --- |
| 64 | 流光 | `bench-motion` | ai-thought-pill |
| 65 | 灵岛 | `bench-motion` | dynamic-island-morph |
| 66 | 磁栏 | `bench-motion` | magnetic-dock |
| 67 | 追点 | `bench-motion` | six-dot-orbit |
| 68 | 抄成 | `bench-motion` | copy-button |
| 69 | 入袋 | `bench-motion` | cart-badge |
| 70 | 揭字 | `bench-motion` | text-reveal |
| 71 | 息光 | `bench-motion` | breath-orb |

## 字体许可

- Fraunces，Undercase Type，SIL Open Font License。只用了拉丁斜体。
- Noto Sans SC、Noto Serif SC，Google，SIL Open Font License。仓库里是本页用字的子集。
