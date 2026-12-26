# MessageBox 消息弹窗

在组件的 `setup` 中调用 `useMessageBox()`，再在模板中挂载一次返回的 `<MessageBoxHolder />`。调用 `messageBox.alert()`、`messageBox.confirm()` 或 `messageBox.prompt()` 后，用 `await` 读取用户操作。

## 提示框

用 `alert()` 显示一条需要用户确认的消息。点击「知道了」后返回 `{ action: 'confirm' }`。提示框默认只显示确认按钮。

<demo src="./demos/alert-message-box.vue"></demo>

## 确认框

用 `confirm()` 在执行操作前询问用户。分别点击「发布」「返回编辑」和右上角关闭按钮，查看 `confirm`、`cancel` 和 `close` 三种结果。按 Escape 也会返回 `close`。

<demo src="./demos/confirm-message-box.vue"></demo>

## 输入框与异步校验

用 `prompt()` 收集单行输入。清空后提交会触发 `inputPattern` 校验，输入单个字符会触发 `inputValidator`。输入「月报」后按 Enter 或点击「保存」，模拟的重名检查会返回错误。修改名称后可以再次提交，保存成功后页面会显示新名称，下次打开也会把它填入输入框。

`beforeConfirm` 等待期间，输入框保持只读，确认按钮显示加载状态，所有关闭入口暂停响应。

<demo src="./demos/prompt-message-box.vue"></demo>

## 自定义内容、样式与关闭方式

`message` 可以接收 Vue 组件。示例用一个组件显示通知范围，通过 `style` 调整本次弹窗的宽度和间距。右上角关闭按钮、警告图标和 Escape 已关闭。可以点击遮罩关闭，也可以使用底部按钮选择操作。

<demo src="./demos/custom-message-box.vue"></demo>

## API

### 方法

`useMessageBox()` 返回 `{ messageBox, MessageBoxHolder }`。

| 方法                 | 参数                      | 返回值                            |
| -------------------- | ------------------------- | --------------------------------- |
| `messageBox.alert`   | `MessageBoxOptions`       | `Promise<MessageBoxResult>`       |
| `messageBox.confirm` | `MessageBoxOptions`       | `Promise<MessageBoxResult>`       |
| `messageBox.prompt`  | `MessageBoxPromptOptions` | `Promise<MessageBoxPromptResult>` |

### 通用选项

| 属性                 | 类型                                                                                           | 默认值                              | 说明                                                    |
| -------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------- | ------------------------------------------------------- |
| `message`            | `string \| Component`                                                                          | 必填                                | 弹窗正文，可传入字符串或 Vue 组件                       |
| `title`              | `string`                                                                                       | 提示 / 请确认 / 请输入              | 可见标题，同时作为对话框的可访问名称                    |
| `confirmButtonText`  | `string`                                                                                       | 确认                                | 确认按钮文案                                            |
| `cancelButtonText`   | `string`                                                                                       | 取消                                | 取消按钮文案，适用于 `confirm` 和 `prompt`              |
| `showClose`          | `boolean`                                                                                      | `alert` 为 `false`，其余为 `true`   | 是否显示右上角关闭按钮                                  |
| `showWarningIcon`    | `boolean`                                                                                      | `confirm` 为 `true`，其余为 `false` | 是否在标题前显示警告图标                                |
| `closeOnClickModal`  | `boolean`                                                                                      | `false`                             | 是否允许点击遮罩关闭                                    |
| `closeOnPressEscape` | `boolean`                                                                                      | `alert` 为 `false`，其余为 `true`   | 是否允许按 Escape 关闭                                  |
| `style`              | `CSSProperties`                                                                                | —                                   | 本次弹窗的面板样式，支持 `--sy-message-box-*` 变量      |
| `beforeConfirm`      | `(value: string) => boolean \| string \| undefined \| Promise<boolean \| string \| undefined>` | —                                   | 确认前调用。`prompt` 传入当前输入值，其余弹窗传空字符串 |

`beforeConfirm` 返回 `true` 或 `undefined` 时完成确认。返回错误文案时，弹窗保留并显示该文案。返回 `false`、空字符串、抛出异常或 Promise 被拒绝时，显示默认提示「操作失败，请重试」。

### 输入框选项

`MessageBoxPromptOptions` 在通用选项基础上增加以下字段。

| 属性                | 类型                                   | 默认值         | 说明                                                     |
| ------------------- | -------------------------------------- | -------------- | -------------------------------------------------------- |
| `inputLabel`        | `string`                               | 输入内容       | 输入框的可访问名称                                       |
| `inputValue`        | `string`                               | `''`           | 打开时的初始输入值                                       |
| `inputPlaceholder`  | `string`                               | —              | 输入框的占位提示                                         |
| `inputPattern`      | `RegExp`                               | —              | 输入值必须匹配的正则表达式                               |
| `inputValidator`    | `(value: string) => boolean \| string` | —              | 返回 `true` 通过，返回 `false` 或字符串时保留弹窗        |
| `inputErrorMessage` | `string`                               | 请输入有效内容 | 正则不匹配，或验证函数返回 `false`、空字符串时使用的提示 |

提交时依次执行 `inputPattern`、`inputValidator` 和 `beforeConfirm`。某一步失败后保留原输入，可以继续修改或重试。

### 返回结果

| `action`  | 触发方式                                                  | 返回值                                                                                          |
| --------- | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `confirm` | 点击确认按钮，或在输入框按 Enter 并通过校验               | `alert` 和 `confirm` 返回 `{ action: 'confirm' }`，`prompt` 返回 `{ action: 'confirm', value }` |
| `cancel`  | 点击底部取消按钮                                          | `{ action: 'cancel' }`                                                                          |
| `close`   | 点击右上角关闭按钮、使用已启用的遮罩或 Escape，或宿主卸载 | `{ action: 'close' }`                                                                           |

## 挂载与样式

- 同一个 `MessageBoxHolder` 内的请求按调用顺序显示。宿主卸载时，正在显示和排队的请求均以 `close` 结束。
- 将宿主放在业务表单外。需要局部主题时，将它挂载到对应的 `ThemeProvider` 内。
- 通过 `style` 传入 `--sy-message-box-width`、`--sy-message-box-gap` 或 `--sy-message-box-error-color`，可覆盖本次弹窗的面板宽度、内容与按钮间距或错误文字颜色。默认面板宽度为 `23rem`，窄屏会限制在可用空间内。
