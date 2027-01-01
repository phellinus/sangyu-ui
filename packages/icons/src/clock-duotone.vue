<script setup lang="ts">
/** 绘制双色描边时钟图标 */
defineOptions({ name: 'SyClockDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#3d63c5"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<circle cx="24" cy="24" r="18" />
		<path stroke="var(--sy-icon-accent-color, #b86c19)" d="M24 13v11l8 5" />
	</svg>
</template>
