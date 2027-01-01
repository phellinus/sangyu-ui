<script setup lang="ts">
/** 绘制双色描边地图定位图标 */
defineOptions({ name: 'SyMapPinDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#c7466b"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path d="M38 19c0 9-14 20-14 20S10 28 10 19a14 14 0 1 1 28 0Z" />
		<g stroke="var(--sy-icon-accent-color, #6b54c8)">
			<circle cx="24" cy="19" r="5" />
			<path d="M16 43h16" />
		</g>
	</svg>
</template>
