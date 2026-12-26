# Modal 对话框

`SyModal` 用于在当前页面确认操作或填写简短表单。用 `v-model:visible` 连接父组件的显隐状态，并在 `@ok` 中决定何时关闭。

## 基础用法

点击「发布周报」打开面板。点「取消」后仍是草稿，点「发布」才更新周报状态并关闭面板。默认情况下，标题栏关闭按钮、遮罩和 Escape 都会触发取消。

<demo src="./demos/basic-modal.vue"></demo>

## 异步保存与校验

在「编辑名称」中输入「月报」并保存，可以复现重名错误。输入内容会保留，改为「十二月周报」再次提交即可保存。示例使用本地延时模拟请求。

父组件用 `confirmLoading` 锁定内置操作，同时用相同状态禁用输入框。校验失败时保留 `visible`；保存成功后将它设为 `false`。取消后重新打开，输入框会从上次成功保存的名称开始。

<demo src="./demos/rename-modal.vue"></demo>

## 自定义标题、页脚和关闭方式

「归档项目」要求用户明确选择操作，因此关闭了遮罩取消、Escape 和标题栏关闭按钮。`#footer` 提供 `ok` 和 `cancel` 方法，让「确认归档」和「继续编辑」复用内置操作的事件与加载守卫。

<demo src="./demos/footer-modal.vue"></demo>

## 局部主题与三层 Token

打开「阅读设置」，在面板内切换深浅色或调整正文留白。对话框通过 Teleport 挂载到 `body`，打开期间仍会响应来源 `ThemeProvider` 的模式和 Token 更新。

<demo src="./demos/theme-modal.vue"></demo>

正文的 `padding` 读取 `--sy-modal-body-padding`。默认引用链为 `components.modal.bodyPadding → semantic.spacing.md → base.spacing.md`。示例逐层增加覆盖，可以观察到以下结果。

| 选择         | 本次生效的设置                 | 正文留白 | 标题栏上下留白 |
| ------------ | ------------------------------ | -------- | -------------- |
| 默认         | 项目预设                       | 16px     | 12px           |
| 覆盖基础层   | `base.spacing.md`              | 28px     | 24px           |
| 再覆盖语义层 | `semantic.spacing.md`          | 22px     | 18px           |
| 再覆盖组件层 | `components.modal.bodyPadding` | 10px     | 18px           |

同一示例还通过 `components.modal.width` 将默认宽度从 `32rem` 改为 `25rem`。标题栏的上下留白可用 `components.modal.headerPaddingBlock` 单独设置。页脚向正文投射柔和阴影，可通过 `components.modal.footerShadow` 调整或设为 `'none'`。

## API

### Props

| 属性             | 类型      | 默认值   | 说明                                         |
| ---------------- | --------- | -------- | -------------------------------------------- |
| `visible`        | `boolean` | 必填     | 由父组件控制是否打开，支持 `v-model:visible` |
| `title`          | `string`  | 必填     | 默认标题，标题节点同时为对话框提供可访问名称 |
| `okText`         | `string`  | `'确定'` | 内置确认按钮文字                             |
| `cancelText`     | `string`  | `'取消'` | 内置取消按钮文字                             |
| `confirmLoading` | `boolean` | `false`  | 显示内置确认按钮的加载态，同时阻止确认和取消 |
| `closable`       | `boolean` | `true`   | 显示标题栏关闭按钮                           |
| `maskClosable`   | `boolean` | `true`   | 点击遮罩时请求取消                           |
| `escToExit`      | `boolean` | `true`   | 按 Escape 时请求取消                         |
| `footer`         | `boolean` | `true`   | 显示整个页脚，包括自定义页脚                 |

### Events

| 事件             | 参数    | 触发时机                                        |
| ---------------- | ------- | ----------------------------------------------- |
| `ok`             | 无      | 用户确认。父组件处理提交，并在适当时机关闭      |
| `cancel`         | 无      | 用户通过可用的取消入口请求关闭                  |
| `update:visible` | `false` | 在 `cancel` 之后发出，由 `v-model:visible` 接收 |

父组件直接修改 `visible` 只改变显隐状态。仅绑定 `:visible` 时，需自行处理关闭请求。

### Slots

| 插槽      | 参数                                                       | 说明                                                            |
| --------- | ---------------------------------------------------------- | --------------------------------------------------------------- |
| `default` | 无                                                         | 正文，可以放说明或表单                                          |
| `title`   | 无                                                         | 替换标题文字，应保留清晰的可访问名称                            |
| `footer`  | `{ ok: () => void, cancel: () => void, loading: boolean }` | 替换整个操作区。自定义按钮可以绑定 `loading` 同步加载或禁用状态 |

## 键盘、焦点与内容生命周期

- 打开时焦点移入面板，Tab 和 Shift+Tab 在最上层弹层内循环。关闭后，若原触发元素仍在页面且可聚焦，焦点会回到该元素。
- Modal 和 Drawer 共用滚动锁。两层同时打开时，关闭最上层仍会保留下层的滚动锁。
- 关闭后会卸载面板和插槽内容。需要跨次打开保留的表单值应放在父组件。服务端初始渲染时，面板会等到客户端挂载后出现。
