<script setup lang="ts">
/** 绘制双色描边图片图标 */
defineOptions({ name: 'SyPicDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#4564bd"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<rect x="5" y="8" width="38" height="32" rx="5" />
		<g stroke="var(--sy-icon-accent-color, #168675)">
			<circle cx="16" cy="17" r="3" />
			<path d="m8 34 10-9 6 5 7-9 9 10" />
		</g>
	</svg>
</template>
