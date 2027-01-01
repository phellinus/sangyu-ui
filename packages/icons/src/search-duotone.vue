<script setup lang="ts">
/** 绘制双色描边搜索图标 */
defineOptions({ name: 'SySearchDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#4766c6"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<circle cx="20" cy="20" r="14" />
		<path stroke="var(--sy-icon-accent-color, #0d8790)" d="M31 31l10 10M13 20a7 7 0 0 1 7-7" />
	</svg>
</template>
