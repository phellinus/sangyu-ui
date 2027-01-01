<script setup lang="ts">
/** 绘制双色描边筛选图标 */
defineOptions({ name: 'SyFilterDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#4267bc"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path d="M6 9h36v7L29 29v11l-10-5V29L6 16Z" />
		<path stroke="var(--sy-icon-accent-color, #148779)" d="M12 16h24M22 24h4" />
	</svg>
</template>
