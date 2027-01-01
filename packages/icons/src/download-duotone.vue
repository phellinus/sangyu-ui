<script setup lang="ts">
/** 绘制双色描边下载图标 */
defineOptions({ name: 'SyDownloadDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#4c61bc"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path d="M6 29v8a5 5 0 0 0 5 5h26a5 5 0 0 0 5-5v-8" />
		<path stroke="var(--sy-icon-accent-color, #108a77)" d="M24 6v26m-9-9 9 9 9-9" />
	</svg>
</template>
