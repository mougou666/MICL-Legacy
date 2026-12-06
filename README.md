# MICL · Legacy WebKit

一套 material-inspired component library 的老 WebKit 兼容版本。纯 HTML/CSS/JS，无构建、无框架依赖、无原生容器。

不绑定具体机型。兼容策略是保守的 CSS/JS 写法，实际以你的目标 WebView 为准。

## 兼容约束

- 不使用 CSS 变量、`calc()`、`flex`、`grid`、`sticky`
- 布局以 `float` / `absolute` 为主
- 动效只用 `transition` + `transform`
- 图标用纯 CSS 绘制，不依赖 emoji、SVG 字体或外部资源
- 脚本为 ES5，无依赖

## 组件

按钮 / 图标按钮 / FAB / Chip / 卡片 / 列表 / 输入框 / 搜索 / 分段 / 开关 / 复选 / 单选 / 滑杆 / 进度 / 徽标 / 顶栏 / 导航栏 / 弹层 / 对话框 / 提示条 / 菜单 / 步进 / 形状 / 色板与文字层级。

## 文件

```
index.html   组件总览与交互演示
micl.css     组件样式
micl.js      弹层、菜单、对话框、分段、导航等交互
```

## 使用

```html
<link rel="stylesheet" href="micl.css">
<script src="micl.js"></script>
```

按 `index.html` 里的结构组合组件即可。演示页只负责展示，不包含业务逻辑。

## 许可

MIT，见 `LICENSE`。
