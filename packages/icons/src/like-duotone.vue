<script setup lang="ts">
/** 绘制双色描边喜欢图标 */
defineOptions({ name: 'SyLikeDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#c74875"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path d="M22 41C17 38.4 5 30.6 5 21.2a8.8 8.8 0 0 1 17-3.4 8.8 8.8 0 0 1 17 3.4C39 30.6 27 38.4 22 41Z" />
		<path stroke="var(--sy-icon-accent-color, #7859ce)" d="M11 22a4 4 0 0 1 4-4m24-13v8m-4-4h8" />
	</svg>
</template>
