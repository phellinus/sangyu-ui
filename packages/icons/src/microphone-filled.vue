<script setup lang="ts">
/** 绘制多色面性麦克风图标 */
defineOptions({ name: 'SyMicrophoneFilled' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#5b46bd"
		fill="currentColor"
	>
		<path
			d="M9 22a2 2 0 0 1 4 0 11 11 0 0 0 22 0 2 2 0 0 1 4 0 15 15 0 0 1-13 14.9V40h5a2 2 0 0 1 0 4H17a2 2 0 1 1 0-4h5v-3.1A15 15 0 0 1 9 22Z"
		/>
		<rect x="16" y="4" width="16" height="27" rx="8" fill="var(--sy-icon-accent-color, #a684f6)" />
		<path
			d="M22 12h4m-4 6h4"
			fill="none"
			stroke="var(--sy-icon-detail-color, #f2eaff)"
			stroke-width="3"
			stroke-linecap="round"
		/>
	</svg>
</template>
