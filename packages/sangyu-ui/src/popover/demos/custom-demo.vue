<script setup lang="ts">
import { useTemplateRef, type CSSProperties } from 'vue';
import { SyButton, SyPopover } from 'sangyu-ui';

const container = useTemplateRef<HTMLElement>('container');
const panelStyle: CSSProperties = {
	width: '18rem',
	'--sy-popover-radius': '12px',
	'--sy-popover-padding': 'var(--sy-spacing-lg)',
};
</script>

<template>
	<div ref="container">
		<SyPopover
			:popup-container="container ?? undefined"
			:custom-style="panelStyle"
			:show-arrow="false"
			trigger="click"
			position="br"
		>
			<SyButton>查看版本变更</SyButton>
			<template #title>
				<strong>版本变更</strong>
			</template>
			<template #content>
				<ul>
					<li>新增气泡卡片组件</li>
					<li>支持为单张卡片设置宽度、圆角和内边距</li>
				</ul>
			</template>
		</SyPopover>
	</div>
</template>
