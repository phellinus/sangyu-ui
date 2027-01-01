<script setup lang="ts">
/** 绘制多色面性柱状图图标 */
defineOptions({ name: 'SyChartBarFilled' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#5c4cd4"
		fill="currentColor"
	>
		<rect x="32" y="5" width="10" height="33" rx="3" />
		<rect x="19" y="13" width="10" height="25" rx="3" fill="var(--sy-icon-accent-color, #20a693)" />
		<rect x="6" y="22" width="10" height="16" rx="3" fill="var(--sy-icon-detail-color, #f7b546)" />
		<rect x="4" y="40" width="40" height="3" rx="1.5" />
	</svg>
</template>
