<script setup lang="ts">
/** 绘制双色描边文件图标 */
defineOptions({ name: 'SyFileDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#485dc3"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path d="M29 5H14a4 4 0 0 0-4 4v30a4 4 0 0 0 4 4h20a4 4 0 0 0 4-4V16Z" />
		<path stroke="var(--sy-icon-accent-color, #b95836)" d="M29 6v8a2 2 0 0 0 2 2h6M17 26h14m-14 7h10" />
	</svg>
</template>
