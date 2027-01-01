<script setup lang="ts">
/** 绘制双色描边复制图标 */
defineOptions({ name: 'SyCopyDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#6057bc"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path
			stroke="var(--sy-icon-accent-color, #148980)"
			d="M10 34a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4h20a4 4 0 0 1 4 4"
		/>
		<rect x="14" y="14" width="28" height="28" rx="4" />
	</svg>
</template>
