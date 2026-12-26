<script setup lang="ts">
/** 绘制双音符图标 */
defineOptions({ name: 'SyMusicNote' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		fill="none"
		stroke="currentColor"
		stroke-width="4"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path d="M17 34V12l22-5v22" />
		<ellipse cx="12" cy="35" rx="5" ry="4" />
		<ellipse cx="34" cy="30" rx="5" ry="4" />
	</svg>
</template>
