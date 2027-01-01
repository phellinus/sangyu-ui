# 图标库

> Sangyu Design UI 的矢量图标集合，开箱即用、可主题化、支持动态注册。

- **即插即用**：所有 SVG 已转换成 Vue 组件并注册到 `SyIcon` 构造器。
- **主题友好**：面性和双线性图标自带默认配色，可以通过 `SyIcon` 的 `color` 参数或图标元素的 CSS `color` 调整主色。
- **可扩展**：`registerIcon`/`registerIcons` 允许你在运行时追加或覆盖图标。

## 快速开始

```bash
pnpm add @sangyu-ui/icons
```

```vue
<script setup lang="ts">
import { SyIcon } from '@sangyu-ui/icons';
</script>

<template>
	<SyIcon name="search" size="20" color="#165DFF" />
	<SyIcon name="home-filled" size="20" />
	<SyIcon name="home-duotone" size="20" />
	<SyIcon name="like-filled" size="20" color="#E54875" />
	<SyIcon name="loading" :stroke-width="5" spin />
</template>
```

## 自定义图标

```ts
import MyLogo from './my-logo.vue';
import { registerIcon } from '@sangyu-ui/icons';

registerIcon('brand-logo', MyLogo, { aliases: ['logo', 'brand'] });
```

也可以通过 `<SyIcon :component="MyLogo" />` 直接渲染单个 SVG。

## 图标一览

可以按注册名或 Vue 组件名搜索，例如 `home-duotone` 或 `SyHomeDuotone`。选择「全部」可跨样式查找，也可以按样式缩小范围。点击图标卡片可复制注册名。

面性图标以 `-filled` 结尾，双线性图标以 `-duotone` 结尾。

<demo src="./demos/basic.vue"></demo>

### 双线性图标

双线性图标用两种描边颜色区分轮廓和细节。可通过 `color` 调整主色、`--sy-icon-accent-color` 调整辅色，`stroke-width` 同时控制两种描边的宽度。也可以直接导入 Vue 组件，例如 `SyHomeDuotone`。

```vue
<script setup lang="ts">
import { SyIcon } from '@sangyu-ui/icons';
</script>

<template>
	<SyIcon name="home-duotone" :size="32" />
	<SyIcon
		name="home-duotone"
		:size="32"
		color="#6352C4"
		:style="{ '--sy-icon-accent-color': '#C35A7A' }"
		:stroke-width="3"
	/>
</template>
```

### 多色面性图标

多色图标自带三层配色。通过 `color` 参数设置主色，通过 CSS 变量 `--sy-icon-accent-color` 和 `--sy-icon-detail-color` 分别调整辅色和细节色。每个颜色都可以单独覆盖。

```vue
<script setup lang="ts">
import { SyIcon } from '@sangyu-ui/icons';
</script>

<template>
	<SyIcon name="map-pin-filled" :size="32" />
	<SyIcon
		name="map-pin-filled"
		:size="32"
		color="#5546C6"
		:style="{
			'--sy-icon-accent-color': '#A084F5',
			'--sy-icon-detail-color': '#F4E8FF',
		}"
	/>
</template>
```

## 交互 & API

以下示例展示 `SyIcon` 的全部 props（尺寸、颜色、描边、旋转、自定义占位等）：

<demo src="./demos/icon-use.vue"></demo>
