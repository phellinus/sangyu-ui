<script setup lang="ts">
/** 绘制双色描边用户图标 */
defineOptions({ name: 'SyUserDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#555cc0"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<circle stroke="var(--sy-icon-accent-color, #168775)" cx="24" cy="14" r="7.5" />
		<path d="M8 41v-3a12 12 0 0 1 12-12h8a12 12 0 0 1 12 12v3Z" />
	</svg>
</template>
