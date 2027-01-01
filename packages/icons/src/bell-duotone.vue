<script setup lang="ts">
/** 绘制双色描边通知铃铛图标 */
defineOptions({ name: 'SyBellDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#5361c8"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path d="M8 34h32c-4-4-5-8-5-15a11 11 0 0 0-22 0c0 7-1 11-5 15Z" />
		<path
			stroke="var(--sy-icon-accent-color, #bf701b)"
			d="M20 40a5 5 0 0 0 8 0M6 20a17 17 0 0 1 4-10m28 0a17 17 0 0 1 4 10"
		/>
	</svg>
</template>
