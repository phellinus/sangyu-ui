<script setup lang="ts">
/** 绘制多色面性图片图标 */
defineOptions({ name: 'SyPicFilled' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#3c68c7"
		fill="currentColor"
	>
		<rect x="4" y="7" width="40" height="34" rx="6" />
		<path
			d="M8 34v-1l9-10a2 2 0 0 1 2.8 0l4.2 4 5.5-7.1a2 2 0 0 1 3 0L40 29v5a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3Z"
			fill="var(--sy-icon-accent-color, #5bd2af)"
		/>
		<circle cx="15" cy="16" r="4" fill="var(--sy-icon-detail-color, #ffd377)" />
	</svg>
</template>
