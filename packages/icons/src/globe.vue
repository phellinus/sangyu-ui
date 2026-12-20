<script setup lang="ts">
/** 绘制地球经纬网图标 */
defineOptions({ name: 'SyGlobe' });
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
		<ellipse cx="24" cy="24" rx="8" ry="18" />
		<path d="M6 24h36" />
	</svg>
</template>
