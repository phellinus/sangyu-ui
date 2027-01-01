<script setup lang="ts">
/** 绘制多色面性筛选图标 */
defineOptions({ name: 'SyFilterFilled' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#127a85"
		fill="currentColor"
	>
		<path d="M6 9h36v8L29 30v10a2 2 0 0 1-2.9 1.8l-6-3A2 2 0 0 1 19 37V30L6 17Z" />
		<rect x="4" y="6" width="40" height="11" rx="4" fill="var(--sy-icon-accent-color, #39bdaf)" />
		<rect x="13" y="10" width="22" height="3" rx="1.5" fill="var(--sy-icon-detail-color, #d9fff3)" />
	</svg>
</template>
