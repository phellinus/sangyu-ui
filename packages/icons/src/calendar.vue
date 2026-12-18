<script setup lang="ts">
/** 绘制日历图标 */
defineOptions({ name: 'SyCalendar' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		fill="none"
		stroke="currentColor"
		stroke-width="4"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<rect x="6" y="10" width="36" height="32" rx="4" />
		<path d="M15 6v8m18-8v8M6 21h36m-27 9h5m8 0h5" />
	</svg>
</template>
