<script setup lang="ts">
/** 绘制多色面性地图定位图标 */
defineOptions({ name: 'SyMapPinFilled' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#d84964"
		fill="currentColor"
	>
		<path
			d="M24 4A16 16 0 0 0 8 20c0 9.3 9.4 18.4 14.6 23a2 2 0 0 0 2.8 0C30.6 38.4 40 29.3 40 20A16 16 0 0 0 24 4Z"
		/>
		<path d="M24 4a16 16 0 0 1 16 16c0 9.3-9.4 18.4-14.6 23l-.4.3V4Z" fill="var(--sy-icon-accent-color, #fa8091)" />
		<circle cx="24" cy="20" r="6.5" fill="var(--sy-icon-detail-color, #fff0ef)" />
	</svg>
</template>
