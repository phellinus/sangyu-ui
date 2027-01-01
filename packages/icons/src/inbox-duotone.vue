<script setup lang="ts">
/** 绘制双色描边收件箱图标 */
defineOptions({ name: 'SyInboxDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#4464c0"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path stroke="var(--sy-icon-accent-color, #13877d)" d="M15 25V8h18v17m-13-11h8m-8 6h5" />
		<path d="M11 14 5 28v9a4 4 0 0 0 4 4h30a4 4 0 0 0 4-4v-9l-6-14M5 28h12l3 5h8l3-5h12" />
	</svg>
</template>
