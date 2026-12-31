# SyTextarea 多行文本框

用于输入备注、留言和表单反馈等多行文本。通过 `v-model` 绑定字符串。多行控件支持原生表单校验、拖拽和文本选择。

## 基础用法

`rows` 决定输入框初始显示的行数，默认是 3。使用原生 `label` 的 `for` 关联组件的 `id`，点击标签即可聚焦。

<demo src="./demos/basic-textarea.vue"></demo>

## 长度与计数

`show-count` 显示当前长度，一起传入 `maxlength` 时显示「当前长度 / 上限」。计数与原生长度限制使用相同口径，一个普通换行计 1，`😀` 计 2。浏览器限制用户输入，父层回填的文本按原值显示。

<demo src="./demos/count-textarea.vue"></demo>

## 拉伸方向

用 `resize` 选择允许的拖拽方向。切换下方选项后，可以在支持拖拽手柄的浏览器中试用。横向调整受容器宽度限制。

<demo src="./demos/resize-textarea.vue"></demo>

## 只读与禁用

只读时仍可聚焦、选中和复制内容，控件有 `name` 时也会参与原生表单提交。禁用时控件跳过键盘聚焦和表单提交。

<demo src="./demos/state-textarea.vue"></demo>

## 原生表单与属性透传

`name` 用于从 `FormData` 读取提交值。`required` 和 `minlength` 由浏览器在提交前校验。示例还通过 `textarea-attrs` 关联说明文本并设置拼写检查。

<demo src="./demos/form-textarea.vue"></demo>

在 `SyFormItem` 内，文本框也会继承表单的禁用状态，并把校验状态与错误提示关联到原生控件。[SyForm 表单](/components/form/)

## 实例方法

通过模板引用获取 `SyTextareaInstance`，调用 `focus()`、`blur()` 或 `select()`。

<demo src="./demos/methods-textarea.vue"></demo>

## 主题定制

通过 `ThemeProvider` 的 `tokens.components.textarea` 覆盖局部主题。示例设置了圆角、横向内边距和计数颜色，背景和文字继续随当前亮暗主题切换。[主题变量](/introduce/theme)

<demo src="./demos/theme-textarea.vue"></demo>

## API

### 属性

| 属性                     | 类型                  | 默认值       | 说明                                                  |
| ------------------------ | --------------------- | ------------ | ----------------------------------------------------- |
| `modelValue` / `v-model` | `string`              | `''`         | 父层持有的文本                                        |
| `id`                     | `string`              | `undefined`  | 原生控件标识，可与 `label` 的 `for` 对应              |
| `name`                   | `string`              | `undefined`  | 原生表单提交时使用的字段名                            |
| `placeholder`            | `string`              | `undefined`  | 空值时的输入提示                                      |
| `rows`                   | `number`              | `3`          | 初始可见行数，使用正整数                              |
| `resize`                 | `TextareaResize`      | `'vertical'` | 可选 `'none'`、`'vertical'`、`'horizontal'`、`'both'` |
| `maxlength`              | `number`              | `undefined`  | 原生输入长度上限，`0` 也是有效值                      |
| `minlength`              | `number`              | `undefined`  | 原生输入长度下限，和浏览器校验一起使用                |
| `showCount`              | `boolean`             | `false`      | 是否显示长度                                          |
| `disabled`               | `boolean`             | `false`      | 禁用输入，也可由所在表单项提供                        |
| `readonly`               | `boolean`             | `false`      | 只读，保留聚焦与文本选择                              |
| `textareaAttrs`          | `TextareaNativeAttrs` | `undefined`  | 显式传给原生文本框的属性和监听器                      |

`TextareaNativeAttrs` 基于 Vue 的 `TextareaHTMLAttributes`，其中值、标识、行数、长度、禁用和只读状态由组件属性管理。直接传入组件的 `class` 和 `style` 作用于外层容器，`required`、`aria-*` 和原生监听器透传给文本框。要设置内层控件的类名或样式，可放在 `textareaAttrs` 中。

同名原生属性优先使用 `textareaAttrs` 的值。类名、样式和监听器会合并，`aria-describedby` 会额外合并外部描述、表单提示和计数区域的标识。

### 事件

| 事件                | 参数            | 说明                                                     |
| ------------------- | --------------- | -------------------------------------------------------- |
| `update:modelValue` | `value: string` | 用户编辑后请求父层更新文本，输入法组字完成后提交最终结果 |

`input`、`change`、`focus` 和 `blur` 可以直接监听，监听器接收原生 DOM 事件。

### 实例方法

| 方法     | 类型         | 说明                   |
| -------- | ------------ | ---------------------- |
| `focus`  | `() => void` | 聚焦文本框             |
| `blur`   | `() => void` | 让文本框失焦           |
| `select` | `() => void` | 选中文本框中的全部文本 |
