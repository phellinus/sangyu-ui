# SyMessage 全局提示

保存成功、上传进行中或请求失败时，可以调用 `SyMessage` 显示一条简短反馈。应用入口引入一次组件库样式，业务代码从 `sangyu-ui` 按需导入服务。

```ts
import { SyMessage } from 'sangyu-ui';
import 'sangyu-ui/style.css';

SyMessage.success('草稿已保存');
```

## 基础用法

选择一种状态查看提示。`normal` 默认只显示文字，`info`、`success`、`warning`、`error` 和 `loading` 带有对应的图标。六种提示都默认在 3 秒后自动关闭。

<demo src="./demos/basic-demo.vue"></demo>

## 六个位置

`top` 和 `bottom` 分别表示顶部居中和底部居中。四个角使用 `top-left`、`top-right`、`bottom-left`、`bottom-right`。连续点击同一位置时，顶部的提示向下堆叠，底部的提示向上堆叠，最早的提示靠近屏幕边缘。

<demo src="./demos/position-demo.vue"></demo>

## 原位更新

同一服务中，相同 `position` 和 `id` 的调用会更新已有提示，并保留队列顺序。开始上传时传入 `duration: 0` 让提示常驻，完成后用同一位置和标识调用 `success`，显式传入新的 `duration` 开始倒计时。只更新文字或状态会沿用已有计时。

<demo src="./demos/update-demo.vue"></demo>

## 关闭、清空与暂停计时

设置 `closable: true` 允许用户点击关闭按钮，也可以保存方法返回的句柄，调用 `handle.close()`。这两种方式和自动到时都会在移除消息后触发一次 `onClose`。批量清理使用 `clear(position?)`，静默移除指定位置或整个服务中的提示。

点击「显示两条提示」后，顶部提示可手动关闭，底部提示会在 5 秒后消失。底部启用了 `resetOnHover`，鼠标移入即可暂停。键盘焦点进入任意提示时也会暂停计时。暂停条件全部解除后，从完整的 `duration` 重新计时。

<demo src="./demos/close-demo.vue"></demo>

## 自定义内容、图标与主题

`content` 与 `icon` 都接受 Vue 渲染函数。下面的示例用对勾图标和加粗的文件名展示结果。提示需要跟随局部主题时，在 `ThemeProvider` 的后代组件中调用 `useTheme()`，将返回值通过 `theme` 传给这条消息。这里覆盖了卡片圆角和信息图标的颜色。

<demo src="./demos/custom-demo.vue"></demo>

## API

### 服务与句柄

| 调用                                     | 参数                        | 返回值           | 作用                                            |
| ---------------------------------------- | --------------------------- | ---------------- | ----------------------------------------------- |
| 六种状态方法，如 `SyMessage.info(input)` | `string \| MessageConfig`   | `MessageHandle`  | 新增提示或更新同位置、同标识的提示              |
| `handle.close()`                         | 无                          | `void`           | 关闭对应提示，可重复调用                        |
| `SyMessage.clear(position?)`             | `MessagePosition`，可省略   | `void`           | 清空单个位置，省略参数时清空全部位置            |
| `createMessage(appContext?)`             | Vue 的 `AppContext`，可省略 | `MessageService` | 创建拥有独立队列的服务，方法与 `SyMessage` 相同 |

需要随页面卸载一起清理提示时，可以创建独立实例。自定义消息内容需要访问应用级注入时，可在组件的 `setup` 中将当前实例的 `appContext` 传给工厂。

```vue
<script setup lang="ts">
import { getCurrentInstance, onUnmounted } from 'vue';
import { SyButton, createMessage } from 'sangyu-ui';

const message = createMessage(getCurrentInstance()?.appContext);
onUnmounted((): void => message.clear());
</script>

<template>
	<SyButton @click="message.info('筛选条件已应用')">应用筛选</SyButton>
</template>
```

### MessageConfig

| 字段           | 类型                             | 默认值     | 说明                                                     |
| -------------- | -------------------------------- | ---------- | -------------------------------------------------------- |
| `content`      | `string \| RenderFunction`       | 必填       | 正文，字符串按文本展示                                   |
| `id`           | `string`                         | 自动分配   | 同一位置内用于更新的业务标识                             |
| `position`     | `MessagePosition`                | `'top'`    | 选择六个位置之一                                         |
| `duration`     | `number`                         | `3000`     | 毫秒数，`0` 表示常驻。负数和非有限数值回退到默认时长     |
| `closable`     | `boolean`                        | `false`    | 显示关闭按钮                                             |
| `showIcon`     | `boolean`                        | `true`     | 显示当前状态图标或自定义图标                             |
| `icon`         | `RenderFunction`                 | 按状态决定 | 用自定义渲染函数替换状态图标                             |
| `resetOnHover` | `boolean`                        | `false`    | 鼠标悬停时暂停，离开后重新计时                           |
| `theme`        | `ThemeContext`                   | —          | 将调用处的主题应用到这一条提示，省略时继承挂载位置的样式 |
| `onClose`      | `(id: string \| number) => void` | —          | 单条提示关闭时回调，参数为业务标识或自动分配的数字       |

### 主题 Token

可以通过 `ThemeProvider` 的 `tokens.components.message` 覆盖卡片外观。提示容器挂载在 `body` 下，单条消息的 `theme` 决定卡片的颜色、阴影和尺寸。同一位置的消息共享堆叠容器，调整全局布局时，把对应 CSS 变量设置在 `:root` 或 `body` 上。

| Token                                                                     | 用途                                                                                                                          |
| ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `background`、`color`、`borderColor`、`shadow`、`radius`                  | 卡片背景、正文、边框、阴影与圆角                                                                                              |
| `infoColor`、`successColor`、`warningColor`、`errorColor`、`loadingColor` | 各状态图标的颜色                                                                                                              |
| `fontSize`、`iconSize`、`paddingX`、`paddingY`、`contentGap`、`maxWidth`  | 文字与图标尺寸、卡片内间距和最大宽度                                                                                          |
| `closeSize`、`closeColor`、`focusColor`                                   | 关闭按钮的尺寸、颜色和键盘焦点轮廓                                                                                            |
| `edgeOffset`、`stackGap`、`zIndex`                                        | 距屏幕边缘的距离、消息之间的间距和堆叠层级，对应 `--sy-message-edge-offset`、`--sy-message-stack-gap`、`--sy-message-z-index` |
