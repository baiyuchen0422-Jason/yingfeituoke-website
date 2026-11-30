# yingfeituoke-website

合肥迎飞拓科技术有限公司（迎飞拓科 / YINGFEITUOKE）企业官网。使用原生 HTML、CSS 和 JavaScript，无框架、无构建、无外部资源依赖。

## 页面与文件结构

```text
index.html                    首页
about/index.html              关于我们、价值观、企业信息
technology/index.html         技术方向、研究思路、延伸阅读与联系入口
assets/css/technology.css     仅技术发展页加载的样式与 SVG 交互
insights/index.html           行业洞察列表（页面展示日期倒序）
insights/*/index.html         9 篇光学与红外热成像文章
news/index.html               公司新闻列表（员工动态）
news/*/index.html             9 篇员工动态
assets/css/editorial.css      列表、卡片和文章阅读样式
assets/images/industry/       行业文章 WebP 配图
assets/images/insights-hero.webp 行业洞察栏目背景
assets/images/news-hero.webp   公司新闻栏目背景
assets/images/originals/      本次 9 张 PNG 原图，网页不加载
assets/css/style.css          公共样式、响应式布局、减少动画设置
assets/js/main.js             移动导航、键盘交互、自动版权年份
assets/images/logo.webp       用户提供的 Logo
assets/images/optical-ring.webp 首页光学主视觉
assets/images/light-space.webp 关于我们空间光影
assets/images/light-field.webp 技术页光场主视觉
favicon.svg                   浏览器图标
robots.txt                    搜索引擎抓取规则
sitemap.xml                   全站 23 页站点地图
.nojekyll                     直接发布静态文件
.gitignore                    忽略本机临时文件
README.md                     修改、发布与域名配置说明
```

正文以用户提供的《迎飞拓科_网站开发文案.md》为准。图片以用户提供的素材为基础，2026-11-30 按负责人要求编辑了五张主视觉的色彩与光照，并转换为 WebP 以减小体积；原图保留。抽象空间与光学图片用于视觉表达，不代表实际办公场所、设备或产品。未添加产品型号、客户、认证、专利、邮箱或备案信息。

## 技术发展页优化（2026-11-30）

- 保留原有 Logo、导航、页脚、光波背景和三个方向 ID：`precision-optics`、`optoelectronic-fusion`、`computational-imaging`。首页原有入口继续有效。首屏保留两行主标题，改用新的关注方向文案，增加滚动至技术方向的文字链接。
- 三栏采用开放排版、细分隔线和统一尺度的内联 SVG，分别表达透镜光路、光电信号传递、像素与图像重构；图示仅作概念表达，设置 `aria-hidden`，未添加技术参数或成果数据。
- 新增研究思路的四个条目、三篇现有行业文章入口以及指向 `about/#company-information` 的联系入口。文章标题、摘要和封面复用现有页面，未新增文章或日期；整张阅读卡片只有一个链接，摘要最多显示两行。
- 样式集中在 `assets/css/technology.css?v=20261130-tech1`，全部限定于 `.page-technology`。公共 CSS、公共 JS 和其余页面未改动；继续沿用现有的渐进滚动动效。正文默认可见，减少动态时禁用位移和动画；脚本不可用时，技术页导航保持展开并使用普通文档流，避免遮挡锚点。
- 实际浏览器检查：1440、1280、768、390、375px 无整体横向溢出；两行主标题、技术栏标题和正文基线、图片比例、菜单 Enter/Space/Esc、链接与三个原有锚点、清晰键盘焦点均已检查。首页、关于我们、行业洞察另在 1440px 和 375px 回归检查通过，浏览器未记录控制台错误。
- 无脚本通过本地隔离预览移除脚本并设置 CSP 验证；减少动态通过隔离预览启用对应 CSS 和 JavaScript 分支验证，未改动操作系统设置。未进行实体手机或其他浏览器内核测试。全站静态检查通过：23 页、1384 处根路径及项目子路径引用；`node --check assets/js/main.js` 通过。网站无需构建。

## 首页与阅读体验优化（2026-11-30）

首页现为首屏、公司简介、技术方向、行业洞察、最新三条公司新闻和页脚。全站新增吸顶导航、联系我们锚点、返回顶部及渐进动效；行业列表增加主题筛选，九篇技术文章增加目录、章节高亮与阅读进度，九篇短新闻精简重复解释并补齐相邻文章。

沿用现有静态技术栈与发布方式，没有新增运行时依赖。核心内容保留在 HTML；不加载 JavaScript 时全部文章、导航和原生目录仍可访问。移动端简化动画，prefers-reduced-motion 关闭循环与位移效果。现有 Logo、素材、路径、技术正文及企业信息保留。

实现说明、维护位置、检查范围与验证限制见 [交互优化记录](docs/interaction-update.md)。发布前可运行：

```sh
python3 scripts/check_site.py
node --check assets/js/main.js
```

脚本使用 Python 标准库，无需安装依赖；网站本身不需要 Python 或 Node。公共 CSS/JS 的版本参数为 `v=20261130-ui3`，修改资源后请同步更新所有 HTML 中的版本标记。

## 行业博客配图彩色更新（2026-11-30）

- 其余六张光学文章配图已改为蓝、青、紫及少量暖色反射的彩色版本，保留原有主题与构图。首页、行业列表、详情页及分享图片同步使用 `assets/images/industry/*-color.webp`，三张热成像配图保持原样。
- 六张新图均为 1672 × 941 WebP，合计约 713 KB。原版 WebP 与 PNG 保留，无新增依赖；正文、日期、导航、新闻栏目及部署配置未变。
- 图片来源、最终路径和实际编辑提示词见 [行业博客彩色素材说明](docs/blog-color-assets.md)。
- 检查：23 页共 1050 处根路径与项目子路径引用通过；8 个换图页面在 320px 下无横向溢出，1440px 列表与 390px 详情显示正常，6 张新封面加载成功，列表跳转、返回与 Enter/Esc 菜单正常，未发现控制台错误。

## 新闻与行业文案更新（2026-11-30）

- 当前网站共有 23 页。根据负责人提供的《迎飞拓科_公司新闻全篇改写.md》，替换全部 9 篇新闻正文，精简标题与列表摘要，保留各篇 9 个正文段落。新闻列表与详情统一显示发布单位“合肥迎飞拓科技术有限公司”，保留原路径，按错开的页面日期倒序排列；日期用于内容编排，不作为事件实际发生时间或历史部署记录。
- 新闻页面以黑白灰为主，沿用统一导航、页脚、字体及响应式布局；其他栏目保留上一轮光学配色。新闻不添加外部来源、引用标注或 NewsArticle 结构化数据。
- 根据《迎飞拓科_行业洞察专业改写与热成像专题.md》更新原有 7 篇文章，并新增 `insights/thermal-imaging-key-specifications/` 与 `insights/radiometric-thermal-measurement/`。现有日期保留，新专题发布日期和结构化数据 `datePublished` 为实际首发日 2026-11-30；旧文结构化数据保留真实首发日 2026-11-27，全部修订文章 `dateModified` 为 2026-11-30。
- 行业文章保留正文小标题、技术条件、理论示例、公式和表格；去掉引用编号、来源名称及编辑附录。公式以原生 HTML 排版，表格在窄屏内可横向滚动，不引入公式渲染库。不得把文中的理论参数和热图示意描述为公司产品或实测结果。
- 新增三张 16:9 热成像示意图，分别用于参数解读、红外测温和多波段观察。首页最近三篇、行业列表、详情页、Open Graph 及结构化数据使用对应图片；新图以白热和红黄紫伪彩显示热源轮廓，旧图保留。内置 image_gen 的生成提示词与最终文件路径见 [热成像素材说明](docs/thermal-assets.md)。
- 新增页面后，已同步首页卡片、相邻文章、栏目文章数量与 sitemap。文稿源文件仍保留在负责人提供的本机位置，不作为网页内容上传。后续修改需要同步正文、列表摘要、meta description 和相邻文章标题。
- 本次检查：23 页在 320px 下均无页面横向溢出，另检查 390px、768px、1440px 阅读效果。新闻跳转、返回列表、相邻文章及 Enter/Esc 菜单操作正常；比较表可通过键盘横向滚动。1050 处根路径与项目子路径引用核验通过，9 篇新闻共 81 个正文段落完整，未发现控制台错误。三个新热图合计约 122 KB。

## 彩色视觉更新（2026-11-30，上一轮）

- 首页、关于我们、技术发展、行业洞察和公司新闻使用新增的 `assets/images/*-color.webp`：蓝紫光环、浅蓝空间光影、蓝紫光场、蓝色光学弧面、蓝紫玻璃结构。文件结构中无后缀的五张旧 WebP 保留作原版；Logo 和七张行业文章内容图保持原样。
- 公共配色改为深海军蓝、蓝色强调、少量紫色与青色；同步更新导航当前状态、按钮、阅读链接、栏目标签、技术线稿、首页新闻入口、页脚与 favicon。正文保持深字浅底。
- 使用内置 `image_gen` 编辑素材，生成提示词、源文件与最终资源路径记录在 [素材说明](docs/visual-assets.md)。网页只加载压缩后的五张 WebP，合计约 0.32 MB，无新增外部资源或运行时依赖。
- 保留全部 21 页正文、文章展示日期、导航及电话功能。已检查 320px、390px 手机、768px 平板和 1440px 桌面效果，手机菜单 Enter/Esc 交互正常；未发现横向溢出或控制台错误。按钮、链接与标签的文字对比度不低于 4.5:1。
- 本次修改前已同步仓库负责人新增的 `CNAME`（`yingfeituoke.com`），不修改 DNS 或 Pages 发布设置。2026-11-30 核实正式域名 HTTPS 首页返回 200，默认 Pages 项目地址和 HTTP 首页均跳转到正式 HTTPS 域名。此状态更新取代下方历史发布记录中的临时默认域名状态。

## 修改与本地预览

- 直接编辑对应页面 HTML 的标题和段落。每页保留一个 `h1`，同步修改该页的 `title`、`description` 和 Open Graph 标题、描述。
- 全站页眉、页脚均为静态 HTML，修改公共导航或公司信息时请同步所有页面。企业信息位于 `about/index.html`。
- 电话文本及链接统一为 `15397119585`、`tel:15397119585`。
- 版权年份由 `assets/js/main.js` 按访问者当前年份更新；JavaScript 不可用时显示 HTML 中的后备年份。禁用 JavaScript 时导航仍可访问。
- 替换图片时沿用相同文件名，或同步更新 HTML 的 `src`、`width` 和 `height`。
- 页面使用相对路径：根页面为 `./assets/...`，栏目页为 `../assets/...`，文章详情页为 `../../assets/...`。不要改为 `/assets/...`，以免 GitHub Pages 项目路径下资源失效。

在仓库目录运行以下命令，然后打开 <http://127.0.0.1:8000/>。Python 仅用于可选的本地预览，网站发布和访问不需要 Python。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## GitHub Pages 发布

现有仓库：<https://github.com/baiyuchen0422-Jason/yingfeituoke-website>。

1. 登录仓库所有者账户，打开 [Settings → Pages](https://github.com/baiyuchen0422-Jason/yingfeituoke-website/settings/pages)。
2. 在 **Build and deployment** 中选择 **Deploy from a branch**，Branch 选择 **main**，目录选择 **/(root)**，点击 **Save**。
3. 在 [Actions](https://github.com/baiyuchen0422-Jason/yingfeituoke-website/actions) 等待 `pages build and deployment` 成功，再访问默认地址：<https://baiyuchen0422-jason.github.io/yingfeituoke-website/>。
4. 验证首页、`about/`、`technology/`、图片、CSS、JavaScript 均正常后，再启用自定义域名。

后续向 `main` 提交文件会触发更新，无需运行构建命令或安装 npm 依赖。

**发布配置（2026-11-27）：** 网站代码已通过连接的 GitHub 插件提交到现有仓库 `main`。Pages 已通过 GitHub 官方 CLI 配置为 `main / (root)`，默认域名启用 HTTPS。首次构建成功，三个页面与全部 CSS、JavaScript、图片、favicon、robots.txt、sitemap.xml 在线返回 HTTP 200，内容与本地版本逐字节一致；线上移动导航和控制台检查通过。代码上传、Pages 发布、DNS 生效为三个独立步骤，不可互相替代。首版栏目更新时保留了当时的自定义域名。此后网站负责人删除了 `CNAME`，当前使用 GitHub Pages 默认项目地址；本次新闻改写保留最新仓库状态，沿用 `main / (root)`，不修改域名、DNS、HTTPS 或部署设置。2026-11-27 更新前查询域名仍返回 NXDOMAIN；Pages 构建状态与域名公网可访问性需要分别核实。

## yingfeituoke.com 与阿里云 DNS

仅使用 GitHub Pages 托管，阿里云管理域名与 DNS。以下配置根据 GitHub 与阿里云官方文档于 2026-11-27 核对。

### 启用域名的顺序

1. 先确认上述默认 Pages 地址能打开。
2. 在 [Pages 设置](https://github.com/baiyuchen0422-Jason/yingfeituoke-website/settings/pages) 的 **Custom domain** 填入 `yingfeituoke.com` 并保存。分支发布模式下，GitHub 会自动在 `main` 根目录提交 `CNAME` 文件，其内容应只有一行 `yingfeituoke.com`。本地也应同步这次提交，后续上传时保留该文件。
3. 打开 [阿里云云解析 DNS](https://dns.console.aliyun.com/)，进入 **公网权威解析 → yingfeituoke.com → 解析设置**，按下表填写，解析请求来源选“默认”，TTL 选 10 分钟（600 秒）。阿里云同一记录集合可填写多个 A 记录值；也可分别添加四条记录。
4. DNS 检查通过、证书签发后，在 Pages 设置勾选 **Enforce HTTPS**。验证 `https://yingfeituoke.com/` 和 `https://www.yingfeituoke.com/`；后者应转到主域名。DNS 和证书可能需要最多 24 小时。
5. 当前所有页面的 `canonical`、`robots.txt` 和站点地图已统一使用配置中的目标地址 `https://yingfeituoke.com/`。内部导航和图片仍使用相对路径，同时兼容项目子路径和域名根路径。

### 必需解析记录

| 记录类型 | 主机记录 | 记录值 | 已有记录如何调整 |
| --- | --- | --- | --- |
| A | @ | 185.199.108.153 | 若已有该值则保留；主域名用于本官网后，替换指向旧网站的 A 记录，并移除冲突的 CNAME/URL 转发 |
| A | @ | 185.199.109.153 | 同上；四个 A 值共同保留 |
| A | @ | 185.199.110.153 | 同上；四个 A 值共同保留 |
| A | @ | 185.199.111.153 | 同上；四个 A 值共同保留 |
| CNAME | www | baiyuchen0422-jason.github.io | 替换旧 www 的 A/AAAA/CNAME 或 URL 转发，保留一个上述 CNAME |

`www` 的记录值不含 `https://`，也不含仓库路径 `/yingfeituoke-website/`。不要添加 `*` 泛解析。不要修改无关的 MX、TXT 或其他子域名记录。

IPv6 可选；不配置不会妨碍网站使用。如已有 `@` 的 AAAA 指向其他服务，应删除或更新为以下四个 GitHub Pages 值：

```text
2606:50c0:8000::153
2606:50c0:8001::153
2606:50c0:8002::153
2606:50c0:8003::153
```

未连接阿里云账户，无法读取后台记录清单或直接修改 DNS。2026-11-27 公开 DNS 查询对 `yingfeituoke.com` 与 `www.yingfeituoke.com` 返回 `NXDOMAIN`（域名当前在公共 DNS 中不存在）。请先在阿里云核实该域名已注册、状态正常、域名拼写正确且 DNS 托管生效；该结果不能单独判断域名是否已购买。再按上表添加记录。不要在域名尚未就绪时提前切换 GitHub Pages 自定义域名，否则默认访问地址可能重定向至无法访问的域名。

可选增强：在 [GitHub 账户 Pages 设置](https://github.com/settings/pages) 验证域名所有权，并按该页面实际生成的主机记录和值添加 TXT。验证码与账户绑定，不能预先编造。

### 官方参考

- [GitHub：从分支发布 Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub：配置自定义域名、A/AAAA/CNAME 与 www 重定向](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [GitHub：HTTPS 与证书检查](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
- [阿里云：第一次配置网站解析](https://help.aliyun.com/zh/dns/getting-started-with-website-dns)
- [阿里云：添加解析记录](https://help.aliyun.com/zh/dns/pubz-add-parsing-record)

## 原三页初次交付检查

- 三页在本地浏览器正常打开，独立标题、描述、单一 `h1`、正确当前导航。
- 桌面 1440px、平板 768px、手机 390px 和窄屏 320px 检查，无横向溢出，长地址自然换行。
- 移动菜单支持点击、Enter/Space、Esc；Esc 关闭后焦点返回按钮；点击菜单外部或焦点离开页眉会收起。
- 有“跳至主要内容”链接及可见键盘焦点；通过 `prefers-reduced-motion` 关闭过渡。
- 三页图片正常显示；样式与脚本均本地加载，浏览器控制台未发现错误。
- 企业名称、信用代码、地址、电话与附件核对一致。
- 初次发布时默认 GitHub Pages 地址已验证可访问。用户随后启用了自定义域名；当前应以域名 DNS 和证书实际状态为准。


## 行业洞察与公司新闻（2026-11-27 更新）

新增两类静态栏目，无后台、数据库或新增运行时依赖。所有 HTML 已生成并可直接由 Pages 托管。

### 内容维护与日期规则

- 行业文稿来自《迎飞拓科_行业博客7篇.md》，每篇正文 6 段，保留原文及段落；文章目录、关键词和编辑说明不作为正文发布。
- 按网站负责人后续要求，行业洞察页面统一仅显示“发布日期”，采用原文稿中各篇的日期；首页卡片、栏目列表和详情页保持一致。页面展示日期为负责人指定的内容编排日期，不代表网站在这些日期已经上线。实际首次部署为 **2026-11-27**，`BlogPosting.datePublished` 保留真实上线日期，`dateModified` 和 sitemap 的 `lastmod` 记录实际修改日期。
- 行业列表按页面展示日期倒序，首页使用最近 3 篇。相邻文章中“上一篇”指较早文章，“下一篇”指较晚文章；首尾显示边界说明，不制造无效链接。
- 员工新闻以提供的《迎飞拓科_员工新闻9篇_示例稿.md》为基础。2026-11-27，网站负责人明确确认九篇中的人物、活动和奖励均真实发生，并授权按这些事实改写发布。当前版本保留已确认信息，重新编写标题、摘要与正文；按原有顺序展示。
- 新闻首页入口、列表、详情、页面标题及分享描述已移除示例提示。活动具体日期尚未提供；页面按负责人要求显示编排的“发布日期”，从 2026-11-20 起，以 20～22 天间隔向前排列。这些展示日期不作为事件发生时间或真实上线时间的记录；新闻页面暂不输出 `NewsArticle` 结构化数据。后续更新以网站负责人提供并确认的事实为准。
- 修改文章时直接编辑对应 HTML；摘要同时用于列表卡片、meta description 与行业文章结构化数据，修改时保持一致。修改标题后也需同步相邻文章链接文本。新建文章时同步列表、导航与 `sitemap.xml`。
- 所有页面保留原有电话、自动版权年份、键盘焦点、跳至正文链接与减少动画设置。顶部导航和页脚均包含五个栏目。

### 文章路径

| 栏目 | 路径 | 内容 |
| --- | --- | --- |
| 行业洞察 | `insights/optical-system-design/` | 光学系统的协同设计 |
| 行业洞察 | `insights/compact-optical-design/` | 光学设备的小型化 |
| 行业洞察 | `insights/understanding-image-quality/` | 成像质量的关键维度 |
| 行业洞察 | `insights/coatings-and-stray-light/` | 镀膜与杂散光控制 |
| 行业洞察 | `insights/visible-and-infrared-imaging/` | 可见光与红外成像 |
| 行业洞察 | `insights/computational-imaging/` | 计算成像 |
| 行业洞察 | `insights/integrated-optical-sensing/` | 光学感知与空间信息融合 |
| 公司新闻 | `news/lost-wallet/` | 拾金不昧 |
| 公司新闻 | `news/better-archives/` | 合理化建议 |
| 公司新闻 | `news/careful-review/` | 认真核对 |
| 公司新闻 | `news/optics-sharing/` | 光学知识交流 |
| 公司新闻 | `news/new-colleague-exchange/` | 新员工交流 |
| 公司新闻 | `news/fire-safety/` | 消防培训 |
| 公司新闻 | `news/autumn-outing/` | 秋季团建 |
| 公司新闻 | `news/birthday-gathering/` | 员工生日会 |
| 公司新闻 | `news/badminton-friendly/` | 羽毛球友谊赛 |

### 图片与原图

`assets/images/industry/` 的配图与文章路径同名。所有内容配图使用统一 16:9 比例和 `object-fit: cover`，仅通过浏览器裁切显示，不拉伸、不改色、不叠加图片文字。两张栏目背景的视觉主体位于右侧，左侧用于页面标题。

PNG 原图在 `assets/images/originals/` 下保留，文件名与 WebP 对应，图片原始字节未修改。原始素材目录 `迎飞拓科官网材料/` 留在本地，不整体上传或作为网站内容发布。

特别说明：素材文件夹中的“背景图/eea293b0…”实际为建筑与点云，应匹配空间感知文章；“每篇文章的图片/31c32f79…”实际为右侧光学弧面，应匹配行业洞察列表背景。以图像内容为准，已校正对应关系。

### 本次栏目更新检查

- 本地 21 个页面与关联静态资源共 61 个 URL 均返回 HTTP 200。
- 核对 473 处相对链接及资源引用；分别按域名根目录和 GitHub Pages 项目子路径解析，均可定位对应文件。
- 7 篇行业文章的 42 个正文段落与提供文稿逐段一致。九篇员工新闻在负责人确认事件真实后完成改写，原文保存在本地素材目录中。
- 原首页主视觉文案、关于我们及技术发展正文、公共交互脚本保留；9 张 PNG 与素材原件逐字节一致。
- 所有 21 页在 320px 手机宽度下无横向溢出；另检查 390px 手机、768px 平板、1440px 桌面布局。
- 浏览器验证移动菜单 Enter/Space 展开、Esc 收起并恢复焦点，以及新闻返回、文章上一篇/下一篇、图片延迟加载；控制台未见错误。
- sitemap 含全部 21 页，各页单一 h1、独立标题和描述、五项导航及当前栏目状态已核对。
- 上传后还需结合当次 Actions 部署状态核验公开访问；自定义域名的 DNS 故障与代码检查结果分别报告。

### 新闻文字更新

九篇新闻分别围绕身边小事、工作改进、工作日常、技术交流、同事成长、安全日常、团队生活与运动时光展开。减少统一的活动通稿句式，保留已确认的人物与奖励金额，通过具体动作和自然段落体现日常交流。未增加未经提供的获奖、合作、经营或研发成果。

写作参考仅用于观察企业官网的叙述方式，不作为迎飞拓科事件的事实来源，不移植其他公司的活动、制度和人物经历：

- [舜宇：2021届承晖大学生座谈会](https://www.sunnyoptical.com/sunnyoptical/en/4810.html)
- [海康威视：员工故事](https://campushr.hikvision.com/)
- [新华三：品牌故事](https://www.h3c.com/cn/pub/minisite/202409/m_story/)

新闻改写检查：主页入口、新闻列表与九个详情页均已移除旧提示，包括 title、meta description、Open Graph 和无障碍标签。11 个相关页面在 320px 下无横向溢出，390px 与 1440px 视觉检查通过；移动导航、返回入口及控制台检查通过。人物、奖励金额和活动内容与负责人确认的基础信息核对，原有文章路径、行业洞察内容和公共交互脚本保持不变。

### 当前页面日期安排

页面不再显示“归档日期”，正文内容保持不变。员工新闻日期由网站负责人授权编排，列表与详情同步：

| 新闻路径 | 页面展示发布日期 |
| --- | --- |
| `news/lost-wallet/` | 2026-11-20 |
| `news/better-archives/` | 2026-10-29 |
| `news/careful-review/` | 2026-10-09 |
| `news/optics-sharing/` | 2026-09-17 |
| `news/new-colleague-exchange/` | 2026-08-28 |
| `news/fire-safety/` | 2026-08-06 |
| `news/autumn-outing/` | 2026-07-17 |
| `news/birthday-gathering/` | 2026-06-25 |
| `news/badminton-friendly/` | 2026-06-05 |
