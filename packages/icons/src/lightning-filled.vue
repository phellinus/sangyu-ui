<script setup lang="ts">
/** 绘制多色面性闪电图标 */
defineOptions({ name: 'SyLightningFilled' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#faad27"
		fill="currentColor"
	>
		<path
			d="M26.5 4.8a1.8 1.8 0 0 1 3.2 1.3L27 19h10a2 2 0 0 1 1.6 3.2L21.5 43.2a1.8 1.8 0 0 1-3.2-1.3L21 29H11a2 2 0 0 1-1.6-3.2Z"
		/>
		<path d="M24 24h13.1L21.5 43.2a1.8 1.8 0 0 1-3.2-1.3Z" fill="var(--sy-icon-accent-color, #e56f2a)" />
		<path d="m23 12-9 12h6Z" fill="var(--sy-icon-detail-color, #fff0b6)" />
	</svg>
</template>
