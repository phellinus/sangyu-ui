<script setup lang="ts">
/** 绘制双色描边剪贴板图标 */
defineOptions({ name: 'SyClipboardDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#4265be"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path d="M16 10h-3a4 4 0 0 0-4 4v24a4 4 0 0 0 4 4h22a4 4 0 0 0 4-4V14a4 4 0 0 0-4-4h-3M16 23h16m-16 6h7" />
		<path stroke="var(--sy-icon-accent-color, #14897c)" d="M20 8a4 4 0 0 1 8 0h4v7H16V8Zm5 26 3 3 5-6" />
	</svg>
</template>
