---
pageClass: sy-popconfirm-guide
---

# Popconfirm 气泡确认框

在触发按钮旁确认一项操作。把要执行的业务逻辑绑定到 `@ok`，触发按钮的点击只负责展开气泡。

## 基础用法

默认插槽放一个可聚焦的原生按钮或 `SyButton`。点击「归档草稿」后选择「归档」或「取消」，页面会记录上次操作。再次打开并按 Escape，上次操作会保留。

<demo src="./demos/basic-demo.vue"></demo>

## 受控显隐

点击「打开气泡」和「关闭气泡」，可以观察父组件的 `visible` 值。使用 `v-model:popup-visible` 后，触发器通过 `update:popupVisible` 请求更新这个值，`popupVisibleChange` 在显隐状态实际改变时触发。如果只需要设置初始状态，传 `default-popup-visible` 即可。

<demo src="./demos/controlled-demo.vue"></demo>

## 异步确认与重试

把校验或保存逻辑传给 `:on-before-ok`。等待 Promise 时，确认按钮会进入加载状态。返回 `true` 会触发 `ok` 并请求关闭。返回 `false` 会保留气泡。抛错或 Promise 拒绝时，`@ok-error` 收到原始错误，用户可以重试。

打开「发布文章」后，先直接点「发布」观察校验提示。再勾选「已完成校对」和「模拟下次请求失败」并发布。看到错误后，在同一个气泡里再次点「发布」即可成功。

<demo src="./demos/async-demo.vue"></demo>

## 弹出方位与状态

`position` 设置首选方位。选定方位和状态后打开气泡，观察箭头与图标的变化。视口边缘空间不足时，浮层会调整实际位置。`type` 控制默认状态图标及其颜色。

<demo src="./demos/position-demo.vue"></demo>

| 首选方向 | 居中     | 起始侧 | 结束侧 |
| -------- | -------- | ------ | ------ |
| 上方     | `top`    | `tl`   | `tr`   |
| 下方     | `bottom` | `bl`   | `br`   |
| 左侧     | `left`   | `lt`   | `lb`   |
| 右侧     | `right`  | `rt`   | `rb`   |

## 自定义内容、面板和按钮

打开「保存新版本」可以看到 `#content` 提供的两行说明和 `#icon` 提供的保存图标。示例把容器元素传给 `:popup-container`，让浮层挂到当前示例中。

`customStyle` 在模板里写作 `:custom-style`，样式作用于气泡面板。可以传入 `{ width: '18rem' }` 调整宽度，也可以传入 `{ '--sy-popconfirm-radius': '1rem' }` 覆盖单个实例的圆角。操作按钮的外观分别由 `ok-button-props` 和 `cancel-button-props` 控制。

<demo src="./demos/custom-demo.vue"></demo>

## API

### Props

| 属性                  | 类型                                          | 默认值                  | 用途                                                       |
| --------------------- | --------------------------------------------- | ----------------------- | ---------------------------------------------------------- |
| `content`             | `string`                                      | —                       | 确认问题，提供 `#content` 时优先使用插槽                   |
| `popupVisible`        | `boolean`                                     | `undefined`             | 受控显隐，支持 `v-model:popup-visible`                     |
| `defaultPopupVisible` | `boolean`                                     | `false`                 | 非受控模式下的初始显隐                                     |
| `position`            | 见上方方位表                                  | `'top'`                 | 面板相对触发器的首选位置                                   |
| `type`                | `'info' \| 'success' \| 'warning' \| 'error'` | `'info'`                | 默认状态图标和颜色                                         |
| `popupContainer`      | `string \| HTMLElement`                       | 触发器所在文档的 `body` | Teleport 挂载目标，可以传已存在的元素或 CSS 选择器         |
| `okText`              | `string`                                      | `'确定'`                | 确认按钮文案                                               |
| `cancelText`          | `string`                                      | `'取消'`                | 取消按钮文案                                               |
| `okButtonProps`       | `PopconfirmButtonProps`                       | —                       | 确认按钮外观，默认使用小号填充按钮                         |
| `cancelButtonProps`   | `PopconfirmButtonProps`                       | —                       | 取消按钮外观，默认使用小号边框按钮                         |
| `okLoading`           | `boolean`                                     | `false`                 | 外部控制确认按钮加载状态，加载期间阻止重复确认             |
| `onBeforeOk`          | `() => boolean \| Promise<boolean>`           | —                       | 确认前的同步或异步回调                                     |
| `onBeforeCancel`      | `() => boolean`                               | —                       | 取消按钮的同步回调，返回 `false` 时保留面板并拦截 `cancel` |
| `customStyle`         | `string \| CSSProperties`                     | —                       | 当前面板的内联样式                                         |

`PopconfirmButtonProps` 取自 `ButtonProps`，只接受 `type`、`size`、`color` 和 `customStyle`。

### 事件

| 事件                  | 参数               | 触发时机                                     |
| --------------------- | ------------------ | -------------------------------------------- |
| `update:popupVisible` | `visible: boolean` | 组件请求打开或关闭，用于更新父组件的绑定值   |
| `popupVisibleChange`  | `visible: boolean` | 实际显隐发生变化，也涵盖父组件主动更改绑定值 |
| `ok`                  | 无                 | 确认通过，随后请求关闭                       |
| `cancel`              | 无                 | 用户点击取消按钮且取消校验通过，随后请求关闭 |
| `okError`             | `error: unknown`   | 当前确认回调抛错或 Promise 拒绝              |

### 插槽

| 名称      | 内容                                                               |
| --------- | ------------------------------------------------------------------ |
| `default` | 单个可聚焦的触发元素。使用组件时，其根元素应能接收事件和 ARIA 属性 |
| `content` | 自定义确认问题，同时作为面板的无障碍名称                           |
| `icon`    | 自定义状态图标，确认问题应在正文中说清楚                           |

打开后焦点会移到取消按钮。面板内按 Escape、点击外部或将焦点移出面板和触发器，都会请求收起。只有点击取消按钮才调用 `onBeforeCancel` 并在通过后发出 `cancel`。

<style>
:where(:root:has(.sy-popconfirm-guide)) {
    --sy-popconfirm-background: var(--sy-color-surface);
    --sy-popconfirm-color: var(--sy-color-text);
    --sy-popconfirm-info-color: var(--sy-color-primary);
    --sy-popconfirm-success-color: var(--sy-color-success);
    --sy-popconfirm-warning-color: var(--sy-color-warning);
    --sy-popconfirm-error-color: var(--sy-color-error);
    --sy-popconfirm-radius: var(--sy-radius-md);
    --sy-popconfirm-padding: var(--sy-spacing-md);
    --sy-popconfirm-gap: var(--sy-spacing-sm);
    --sy-popconfirm-font-size: var(--sy-font-size-md);
    --sy-popconfirm-shadow: var(--sy-shadow-popover);
    --sy-popconfirm-max-width: 24rem;
    --sy-popconfirm-z-index: 1010;
}
</style>
