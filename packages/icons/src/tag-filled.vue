<script setup lang="ts">
/** 绘制多色面性标签图标 */
defineOptions({ name: 'SyTagFilled' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#7047c0"
		fill="currentColor"
	>
		<path
			d="M5 10a5 5 0 0 1 5-5h13a6 6 0 0 1 4.2 1.8l14.5 14.5a6 6 0 0 1 0 8.5L29.8 41.7a6 6 0 0 1-8.5 0L6.8 27.2A6 6 0 0 1 5 23Z"
		/>
		<path
			d="M23 5a6 6 0 0 1 4.2 1.8l14.5 14.5a6 6 0 0 1 0 8.5L39.5 32 12.5 5Z"
			fill="var(--sy-icon-accent-color, #aa84ef)"
		/>
		<circle cx="15.5" cy="15.5" r="4.5" fill="var(--sy-icon-detail-color, #f3e7ff)" />
	</svg>
</template>
