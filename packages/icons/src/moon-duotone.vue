<script setup lang="ts">
/** 绘制双色描边月亮图标 */
defineOptions({ name: 'SyMoonDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#6654bf"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path d="M21 6a18 18 0 1 0 21 23 14 14 0 0 1-21-23Z" />
		<path stroke="var(--sy-icon-accent-color, #b3721e)" d="M35 6v12m-6-6h12" />
	</svg>
</template>
