<script setup lang="ts">
/** 绘制双色描边编辑图标 */
defineOptions({ name: 'SyEditDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#5061bf"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path d="M24 9H11a4 4 0 0 0-4 4v24a4 4 0 0 0 4 4h24a4 4 0 0 0 4-4V24" />
		<path
			stroke="var(--sy-icon-accent-color, #be527c)"
			d="m17 32 1.7-8.2L34.5 8a3.5 3.5 0 0 1 5 0l.5.5a3.5 3.5 0 0 1 0 5L24.2 29.3ZM31.5 11l5.5 5.5"
		/>
	</svg>
</template>
