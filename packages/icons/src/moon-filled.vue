<script setup lang="ts">
/** 绘制多色面性月亮图标 */
defineOptions({ name: 'SyMoonFilled' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#6553cc"
		fill="currentColor"
	>
		<path d="M20 5a19 19 0 1 0 22.7 24.7 1 1 0 0 0-1.4-1.2A15 15 0 0 1 21.4 6.6 1 1 0 0 0 20 5Z" />
		<path
			d="M13.9 11a19 19 0 0 0 25.7 24.1A19 19 0 0 1 8.8 12.7 1.7 1.7 0 0 1 10 12Z"
			fill="var(--sy-icon-accent-color, #9c83ef)"
		/>
		<path
			d="m34 5 1.7 4.3L40 11l-4.3 1.7L34 17l-1.7-4.3L28 11l4.3-1.7Zm6 11 1.1 2.9L44 20l-2.9 1.1L40 24l-1.1-2.9L36 20l2.9-1.1Z"
			fill="var(--sy-icon-detail-color, #f5bd54)"
		/>
	</svg>
</template>
