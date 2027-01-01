<script setup lang="ts">
/** 绘制双色描边书签图标 */
defineOptions({ name: 'SyBookMarkDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#4864bd"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<rect x="8" y="6" width="32" height="36" rx="5" />
		<path stroke="var(--sy-icon-accent-color, #ae6e1a)" d="M20 6v17l6-4 6 4V6M15 34h13" />
	</svg>
</template>
