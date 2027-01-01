<script setup lang="ts">
/** 绘制双色描边显示器图标 */
defineOptions({ name: 'SyMonitorDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#4262c2"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<rect x="5" y="7" width="38" height="26" rx="4" />
		<path d="M24 33v8m-9 0h18" />
		<path stroke="var(--sy-icon-accent-color, #118773)" d="M11 21h6l4-6 5 10 4-4h7" />
	</svg>
</template>
