<script setup lang="ts">
/** 绘制多色面性下载图标 */
defineOptions({ name: 'SyDownloadFilled' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#4660d1"
		fill="currentColor"
	>
		<path
			d="M5 30a3 3 0 0 1 6 0v5a3 3 0 0 0 3 3h20a3 3 0 0 0 3-3v-5a3 3 0 0 1 6 0v5a9 9 0 0 1-9 9H14a9 9 0 0 1-9-9Z"
		/>
		<path
			d="M21 7a3 3 0 0 1 6 0v15l5-5a3 3 0 0 1 4.2 4.2l-10 10a3 3 0 0 1-4.4 0l-10-10A3 3 0 0 1 16 17l5 5Z"
			fill="var(--sy-icon-accent-color, #17a58d)"
		/>
		<rect x="19" y="39.5" width="10" height="3" rx="1.5" fill="var(--sy-icon-detail-color, #b1c8ff)" />
	</svg>
</template>
