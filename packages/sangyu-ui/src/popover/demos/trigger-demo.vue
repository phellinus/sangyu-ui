<script setup lang="ts">
import { SyButton, SyPopover, SySpace } from 'sangyu-ui';
import type { PopoverProps } from 'sangyu-ui';

const TRIGGERS = [
	{ value: 'hover', label: '悬停', content: '指针可以从按钮移到卡片内。' },
	{ value: 'click', label: '点击', content: '再次点击按钮即可关闭。' },
	{ value: 'focus', label: '聚焦', content: '用 Tab 聚焦按钮后打开，再按 Tab 可进入卡片。' },
	{ value: 'contextMenu', label: '右击', content: '卡片出现在按钮旁。' },
] as const satisfies ReadonlyArray<{ value: NonNullable<PopoverProps['trigger']>; label: string; content: string }>;
</script>

<template>
	<SySpace wrap>
		<SyPopover v-for="item in TRIGGERS" :key="item.value" :trigger="item.value" :content="item.content">
			<SyButton>{{ item.label }}</SyButton>
		</SyPopover>
	</SySpace>
</template>
