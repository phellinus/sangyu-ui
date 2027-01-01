<script setup lang="ts">
/** 绘制双色描边相机图标 */
defineOptions({ name: 'SyCameraDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#5a52bc"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path d="M9 13h6l3-5h12l3 5h6a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V17a4 4 0 0 1 4-4Z" />
		<circle stroke="var(--sy-icon-accent-color, #c34a84)" cx="24" cy="26" r="7" />
		<path stroke="var(--sy-icon-accent-color, #c34a84)" d="M35 19h2" />
	</svg>
</template>
