# 校园失物招领 · AI 管理工作台

[在线体验](https://a-stonefish.github.io/campus-lost-found/) · [产品需求与验收说明](./PRD.md) · [交互测试](./tests/flows.py)

从个人用 Figma 设计的单页管理工作台出发，围绕校园失物招领管理员的一次值班，扩展出失物管理、AI 匹配、审核中心和数据分析四个页面。桌面首页以 1440 × 1000 的修改版设计稿为基准，保留原稿中的弥散渐变、玻璃质感、物品插图及信息布局。扩展页面与前端实现使用了 AI 辅助。

## 两分钟体验

1. 在首页打开白色无线耳机的「查看详情」，核对特征，切换下一条匹配，看右侧候选人同步变化。
2. 选择「标记确认」或「排除认定」并提交，查看待办数与系统动态，刷新后核对结果。
3. 打开「失物管理」登记一件虚构的蓝色笔盒，从详情进入「人工复核」并发布，再按物品名称搜索。
4. 在「审核中心」选择异常认领申请，尝试驳回，填写说明后到「已处理记录」查看结果。
5. 在「数据分析」切换学期，选择某一周并导出 CSV。演示完毕可点击头像，选择「恢复初始演示」。

## 实现

- Vue 3 组合式 API 管理物品、复核结果、草稿和动态。页面使用哈希路由，可直接打开 [审核中心](https://a-stonefish.github.io/campus-lost-found/#review)。
- 首页按区域拆分为导航、概览、待办、匹配、失主、趋势、动态七个组件。表单和对话框由浏览器原生控件承载。窄于 940 像素时重新排列卡片与列表。
- Vite 构建，Tailwind CSS 按 Vue 模板生成样式。装饰图使用 WebP，图标和曲线保留 SVG。字体使用系统回退，无需远程字体或第三方接口。
- 所有记录保存在当前浏览器的 localStorage 中。清除站点数据会丢失修改。私信仅保存草稿，不会实际发出。电话、候选人、匹配分数和学期统计均为演示内容，请勿输入真实个人信息。

## 本地运行

使用 Node.js 22.12+ 或 24 和 npm。

```sh
npm ci
npm run dev
```

```sh
npm run build
python -m http.server 8080 --directory docs
```

浏览器访问 http://localhost:8080/ 。另可执行 `npm run offline`，用现代浏览器直接打开生成的 `Campus-Lost-Found.html`。不同浏览器对本地文件的存储策略可能不同。

## 复测和更新

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/flows.py
```

测试在临时浏览器环境中运行，覆盖六档宽度的页面切换与溢出检查、桌面及手机的登记、复核、搜索、重载、草稿、导出和重置。可通过环境变量 `CHROME_BIN` 指定 Chromium 路径，也可向脚本传入要测试的页面 URL。

修改 `src/` 后运行 `npm run build`，将源码和 `docs/` 构建产物一起提交至 main。GitHub Pages 从 main 分支的 /docs 发布，使用相对路径，刷新子页面无需服务端重写。请勿直接修改构建产物。
