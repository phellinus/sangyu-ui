<script setup lang="ts">
/** 绘制双色描边日历图标 */
defineOptions({ name: 'SyCalendarDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#435fc6"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<rect x="6" y="10" width="36" height="32" rx="5" />
		<path d="M6 20h36" />
		<path stroke="var(--sy-icon-accent-color, #118671)" d="M15 6v8m18-8v8M17 30l5 5 9-9" />
	</svg>
</template>
