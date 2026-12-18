<script setup lang="ts">
/** 绘制时钟图标 */
defineOptions({ name: 'SyClock' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		fill="none"
		stroke="currentColor"
		stroke-width="4"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<circle cx="24" cy="24" r="18" />
		<path d="M24 13v12l8 5" />
	</svg>
</template>
