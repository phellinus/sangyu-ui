<script setup lang="ts">
/** 绘制多色面性饼图图标 */
defineOptions({ name: 'SyChartPieFilled' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#7352d7"
		fill="currentColor"
	>
		<path d="M22 5.1v20l14 14A19 19 0 1 1 22 5.1Z" />
		<path d="M26 5.1A19 19 0 0 1 42.9 22H26Z" fill="var(--sy-icon-accent-color, #21ae9e)" />
		<path d="M28 26h14.9a19 19 0 0 1-4.3 10.6Z" fill="var(--sy-icon-detail-color, #f6b64e)" />
	</svg>
</template>
