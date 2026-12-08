# SyEllipseText 文本省略

在表格、文件列表等宽度受限的地方，`SyEllipseText` 将长文本显示为一行。默认在末尾显示三个英文句点 `...`，也可以优先保留文件扩展名或最后几个字。

## 基础用法

两个文件名的最大宽度同为 160px。短文件名完整显示，长文件名超出时显示 `...`。将鼠标移到省略的文本上，或按 Tab 聚焦，可查看原文。按 Escape 关闭提示。

<demo src="./demos/basic-demo.vue"></demo>

### 在文件列表中保留扩展名

下面的文件名最多占用 180px。`:suffix-length="4"` 为 `.pdf` 留出四个字符的位置，方便读者在列表中识别文件类型。

```vue
<script setup lang="ts">
import { SyEllipseText } from 'sangyu-ui'
import 'sangyu-ui/style.css'

const fileName = '华东地区第四季度供应商报价汇总与修订记录.pdf'
</script>

<template>
    <SyEllipseText :text="fileName" :max-width="180" :suffix-length="4" />
</template>
```

## 保留末尾五个字

将 `suffix-length` 设为 `5`，组件会为 `测试成功了` 留出空间，再把能放下的开头接在 `...` 前。拖动滑块，宽度充足时显示全文，逐步收窄时保留尾部，连 `...测试成功了` 都放不下时回到末尾省略。极窄时只显示能容纳的句点。

<demo src="./demos/suffix-demo.vue"></demo>

后缀长度按用户看到的字符计算，例如一个家庭 emoji 或一个带组合重音的字母都算作一个字符。浏览器缺少 `Intl.Segmenter` 时使用原生末尾省略。后缀长度的小数向下取整，负数、非有限数值以及覆盖整段原文的长度按末尾省略处理。

## 全文提示

本例将提示放在文本下方。取消勾选后，长文本继续按原宽度省略。屏幕阅读器仍可读取完整原文。

<demo src="./demos/tooltip-demo.vue"></demo>

## 属性

| 属性               | 类型               | 默认值     | 说明                                                        |
| ------------------ | ------------------ | ---------- | ----------------------------------------------------------- |
| `text`             | `string`           | 必填       | 完整原文                                                    |
| `maxWidth`         | `number \| string` | 主题默认值 | 数字按像素计，字符串可用 `12rem`、`60%` 等 CSS 长度或百分比 |
| `suffixLength`     | `number`           | `0`        | 优先保留的末尾字符数，零表示末尾省略                        |
| `showTooltip`      | `boolean`          | `true`     | 是否在文本被省略时启用全文提示                              |
| `tooltipPlacement` | `Placement`        | `'top'`    | 与 SyTooltip 相同，例如 `bottom`、`top-start`               |

## 宽度与主题

默认最大宽度是父容器的 `100%`。可以通过 `ThemeProvider` 的 `tokens.components.ellipseText.maxWidth` 为一组文本设置统一上限，或通过 CSS 变量 `--sy-ellipse-text-max-width` 覆盖。单个实例传入的 `max-width` 优先，实际宽度仍受父容器限制。文本位于 Flex 或 Grid 子项里时，如果整列被长文本撑开，给承载文本的子项设置 `min-width: 0`，让列可以收缩。
