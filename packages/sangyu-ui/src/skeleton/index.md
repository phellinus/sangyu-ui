# SySkeleton 骨架屏

骨架屏在内容加载时显示占位。用 `SySkeletonLine` 模拟文字行，用 `SySkeletonShape` 模拟头像或图片，并按正文布局组合两种占位。

## 基础用法

将请求的加载状态传给 `loading`。加载中渲染默认插槽，加载完成后挂载 `#content`。再次进入加载状态时，正文会卸载。示例通过复选框切换加载状态，并使用 `animation` 启用动效。

<demo src="./demos/basic-demo.vue"></demo>

## 线型占位

用 `rows` 设置行数，用 `widths` 逐行指定宽度。数字以像素计，字符串可以使用 `'55%'` 等 CSS 宽度。未提供宽度的行默认占满容器。可用 `line-height` 和 `line-spacing` 调整占位的高度和行距。

<demo src="./demos/line-demo.vue"></demo>

## 图形占位

使用 `shape` 在方形和圆形之间切换，使用 `size` 选择尺寸。默认主题下，小号、中号和大号分别为 28px、36px 和 44px。

<demo src="./demos/shape-demo.vue"></demo>

## API

### SySkeleton 属性

| 属性        | 类型      | 默认值  | 说明                     |
| ----------- | --------- | ------- | ------------------------ |
| `loading`   | `boolean` | `true`  | 是否显示加载占位         |
| `animation` | `boolean` | `false` | 是否在加载中启用占位动效 |

### SySkeleton 插槽

| 插槽      | 参数 | 说明                 |
| --------- | ---- | -------------------- |
| `default` | —    | 加载中展示的占位     |
| `content` | —    | 加载完成后展示的正文 |

### SySkeletonLine 属性

| 属性          | 类型                            | 默认值        | 说明                                                      |
| ------------- | ------------------------------- | ------------- | --------------------------------------------------------- |
| `rows`        | `number`                        | `1`           | 占位行数，接受非负安全整数。传入 `0` 或无效行数时渲染零行 |
| `widths`      | `readonly (number \| string)[]` | `[]`          | 每行的宽度。数字以像素计，字符串使用 CSS 宽度             |
| `lineHeight`  | `number`                        | 主题默认 20px | 占位行的高度，单位为像素                                  |
| `lineSpacing` | `number`                        | 主题默认 15px | 相邻占位行的间距，单位为像素                              |

`lineHeight` 和 `lineSpacing` 接受非负有限数值。省略或传入无效数值时回退到当前主题，传入 `0` 时应用零值。

### SySkeletonShape 属性

| 属性    | 类型                             | 默认值     | 说明     |
| ------- | -------------------------------- | ---------- | -------- |
| `shape` | `'square' \| 'circle'`           | `'square'` | 占位图形 |
| `size`  | `'small' \| 'medium' \| 'large'` | `'medium'` | 占位尺寸 |

## 主题与无障碍

Skeleton 的填充色和圆角默认引用公共语义 Token，图形尺寸跟随语义层的控件高度。用 `ThemeProvider` 的 `tokens.components.skeleton` 可在局部覆盖默认值，例如通过 `:tokens="{ components: { skeleton: { lineHeight: '24px' } } }"` 设置默认行高。显式传入的 `line-height` 和 `line-spacing` 优先于主题值。

| <span class="skeleton-token-column">组件 Token</span> | 用途                   |
| ----------------------------------------------------- | ---------------------- |
| `fill`、`highlight`                                   | 占位填充色和动效高亮色 |
| `radius`                                              | 线型和方形占位的圆角   |
| `lineHeight`、`lineSpacing`                           | 默认行高和行距         |
| `shapeSizeSmall`、`shapeSizeMedium`、`shapeSizeLarge` | 三档图形尺寸           |
| `animationDuration`                                   | 动效周期               |

根组件通过 `aria-busy` 表示加载状态，内置行和图形通过 `aria-hidden` 标记为装饰性占位。系统偏好减少动态效果时，占位以静态样式显示。

<style scoped>
table:has(.skeleton-token-column) {
    display: table;
}

table:has(.skeleton-token-column) :is(th, td) {
    min-width: 0;
}

table:has(.skeleton-token-column) th:first-child {
    width: 56%;
}

table:has(.skeleton-token-column) td:first-child {
    white-space: normal;
}

table:has(.skeleton-token-column) td:first-child code {
    display: inline-block;
    white-space: nowrap;
}
</style>
