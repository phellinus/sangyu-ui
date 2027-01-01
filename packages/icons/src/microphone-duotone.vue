<script setup lang="ts">
/** 绘制双色描边麦克风图标 */
defineOptions({ name: 'SyMicrophoneDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#5b56c0"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path d="M10 22a14 14 0 0 0 28 0M24 36v7m-7 0h14" />
		<rect stroke="var(--sy-icon-accent-color, #b44b83)" x="17" y="5" width="14" height="25" rx="7" />
		<path d="M23 13h3m-3 5h3" />
	</svg>
</template>
