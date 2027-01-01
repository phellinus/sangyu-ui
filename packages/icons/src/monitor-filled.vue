<script setup lang="ts">
/** 绘制多色面性显示器图标 */
defineOptions({ name: 'SyMonitorFilled' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#355bc0"
		fill="currentColor"
	>
		<path d="M21 30h6v8h6a2 2 0 0 1 0 4H15a2 2 0 1 1 0-4h6Z" />
		<rect x="4" y="6" width="40" height="28" rx="5" />
		<rect x="8" y="10" width="32" height="19" rx="2" fill="var(--sy-icon-accent-color, #78b8f8)" />
		<path d="M10 12h21L14 26h-4Z" fill="var(--sy-icon-detail-color, #d5edff)" />
	</svg>
</template>
