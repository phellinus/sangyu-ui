<script setup lang="ts">
/** 绘制双色描边音符图标 */
defineOptions({ name: 'SyMusicNoteDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#7554bb"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path d="M17 35V12l23-5v23" />
		<g stroke="var(--sy-icon-accent-color, #bf5186)">
			<ellipse cx="11.5" cy="36" rx="5.5" ry="4.5" />
			<ellipse cx="34.5" cy="31" rx="5.5" ry="4.5" />
			<path d="m17 19 23-5" />
		</g>
	</svg>
</template>
