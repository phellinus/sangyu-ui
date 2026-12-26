---
pageClass: sy-popover-guide
---

# Popover 气泡卡片

在触发元素旁展示补充信息或简单操作。默认插槽接收一个可聚焦的元素，例如原生 `button` 或 `SyButton`。正文可以包含链接、按钮和表单控件。

## 基础用法

用 `title` 和 `content` 传入文本。将指针移到「查看草稿说明」上，或用 Tab 聚焦按钮，即可打开卡片。

<demo src="./demos/basic-demo.vue"></demo>

## 触发方式

通过 `trigger` 设置打开卡片的方式。右击触发时，卡片以触发元素为定位基准。

<demo src="./demos/trigger-demo.vue"></demo>

| `trigger`       | 操作                                     |
| --------------- | ---------------------------------------- |
| `hover`（默认） | 悬停或聚焦触发元素打开，指针可以移入卡片 |
| `click`         | 点击触发元素切换显隐                     |
| `focus`         | 聚焦触发元素打开                         |
| `contextMenu`   | 右击触发元素打开                         |

## 受控显隐

用 `v-model:popup-visible` 将显隐交给父组件。示例可以在卡片外直接设为打开，也可以通过触发按钮或卡片内的「知道了」改变显隐状态。只需指定初始状态时，传 `default-popup-visible`。

打开后，在触发器上按 Tab 可以进入卡片。点击或聚焦卡片与触发器之外的位置会请求关闭。在卡片内按 Escape 关闭时，焦点回到触发元素。

<demo src="./demos/controlled-demo.vue"></demo>

## 弹出方位

用 `position` 设置首选方位。选中一个方位，再点击「预览方位」。视口边缘空间不足时，卡片可能调整实际位置。

<demo src="./demos/position-demo.vue"></demo>

| 首选方向 | 居中     | 起始侧 | 结束侧 |
| -------- | -------- | ------ | ------ |
| 上方     | `top`    | `tl`   | `tr`   |
| 下方     | `bottom` | `bl`   | `br`   |
| 左侧     | `left`   | `lt`   | `lb`   |
| 右侧     | `right`  | `rt`   | `rb`   |

## 自定义内容与样式

`#title` 和 `#content` 分别提供自定义标题和正文，优先于同名属性。示例通过 `:popup-container` 将卡片挂载到已渲染的容器中。

卡片默认显示箭头。传入 `:show-arrow="false"` 可以隐藏箭头，定位会使用无箭头时的间距。

`:custom-style` 作用于卡片面板。示例用 `width` 设置宽度，用 `--sy-popover-radius` 和 `--sy-popover-padding` 覆盖当前实例的圆角和内边距。当前文档预览从语义 token 提供默认值。

<demo src="./demos/custom-demo.vue"></demo>

## API

### Props

| 属性                  | 类型                                             | 默认值                  | 说明                                                 |
| --------------------- | ------------------------------------------------ | ----------------------- | ---------------------------------------------------- |
| `popupVisible`        | `boolean`                                        | `undefined`             | 受控显隐，支持 `v-model:popup-visible`               |
| `defaultPopupVisible` | `boolean`                                        | `false`                 | 非受控模式的初始显隐值                               |
| `disabled`            | `boolean`                                        | `false`                 | 临时隐藏卡片并暂停触发。解除禁用后重新读取当前显隐值 |
| `trigger`             | `'hover' \| 'click' \| 'focus' \| 'contextMenu'` | `'hover'`               | 打开卡片的方式                                       |
| `position`            | 见上方方位表                                     | `'top'`                 | 相对触发器的首选方位                                 |
| `showArrow`           | `boolean`                                        | `true`                  | 是否显示指向触发器的箭头                             |
| `title`               | `string`                                         | —                       | 标题插槽的备用文本                                   |
| `content`             | `string`                                         | —                       | 正文插槽的备用文本                                   |
| `panelLabel`          | `string`                                         | `'详细信息'`            | 没有可见标题时使用的无障碍名称                       |
| `popupContainer`      | `string \| HTMLElement`                          | 触发器所在文档的 `body` | 接收卡片的已挂载元素或 CSS 选择器                    |
| `customStyle`         | `string \| CSSProperties`                        | —                       | 卡片面板的内联样式，支持组件 CSS 变量                |

### 事件

| 事件                  | 参数               | 说明                                                 |
| --------------------- | ------------------ | ---------------------------------------------------- |
| `update:popupVisible` | `visible: boolean` | 组件请求改变显隐，用于更新父组件的绑定值             |
| `popupVisibleChange`  | `visible: boolean` | 有效显隐值实际改变，包含父组件主动更新和禁用状态变化 |

### 插槽

| 名称      | 内容                                                             |
| --------- | ---------------------------------------------------------------- |
| `default` | 一个可聚焦的触发元素。使用组件时，根元素应能接收事件和 ARIA 属性 |
| `title`   | 卡片标题，同时用于提供面板的无障碍名称                           |
| `content` | 卡片正文，可放入交互元素                                         |

<style>
:where(:root:has(.sy-popover-guide)) {
    --sy-popover-background: var(--sy-color-surface);
    --sy-popover-color: var(--sy-color-text);
    --sy-popover-title-color: var(--sy-color-text);
    --sy-popover-padding: var(--sy-spacing-md);
    --sy-popover-gap: var(--sy-spacing-sm);
    --sy-popover-radius: var(--sy-radius-md);
    --sy-popover-font-size: var(--sy-font-size-md);
    --sy-popover-shadow: var(--sy-shadow-popover);
    --sy-popover-max-width: 24rem;
    --sy-popover-z-index: 1010;
}
</style>
