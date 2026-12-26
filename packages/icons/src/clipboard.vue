<script setup lang="ts">
/** 绘制剪贴板图标 */
defineOptions({ name: 'SyClipboard' });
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
		<rect x="16" y="5" width="16" height="9" rx="3" />
		<path d="M16 9h-5a3 3 0 0 0-3 3v27a3 3 0 0 0 3 3h26a3 3 0 0 0 3-3V12a3 3 0 0 0-3-3h-5M16 24h16m-16 8h10" />
	</svg>
</template>
