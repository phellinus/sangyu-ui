<script setup lang="ts">
/** 绘制双色描边对话气泡图标 */
defineOptions({ name: 'SyMessageCircleDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#3e64c5"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path d="M42 23a18 18 0 0 1-25 16.6L6 42l2.7-10.2A18 18 0 1 1 42 23Z" />
		<path stroke="var(--sy-icon-accent-color, #148775)" d="M16 19h16m-16 8h10" />
	</svg>
</template>
