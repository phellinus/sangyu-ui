<script setup lang="ts">
/** 绘制双色描边用户组图标 */
defineOptions({ name: 'SyUsersDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#4f61c1"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<circle cx="18" cy="14" r="7" />
		<path d="M5 40v-3a10 10 0 0 1 10-10h6a10 10 0 0 1 10 10v3" />
		<path stroke="var(--sy-icon-accent-color, #16877e)" d="M29 7a7 7 0 0 1 0 14m6 7a9 9 0 0 1 8 9v3" />
	</svg>
</template>
