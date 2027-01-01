<script setup lang="ts">
/** 绘制双色描边标签图标 */
defineOptions({ name: 'SyTagDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#6652c0"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path
			d="M6 10a4 4 0 0 1 4-4h13a5 5 0 0 1 3.6 1.5l14 14a5 5 0 0 1 0 7L28.5 40.6a5 5 0 0 1-7 0l-14-14A5 5 0 0 1 6 23Z"
		/>
		<g stroke="var(--sy-icon-accent-color, #bc547d)">
			<circle cx="16" cy="16" r="3.5" />
			<path d="m24 30 6-6" />
		</g>
	</svg>
</template>
