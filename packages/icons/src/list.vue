<script setup lang="ts">
/** 绘制项目列表图标 */
defineOptions({ name: 'SyList' });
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
		<path d="M18 12h23M18 24h23M18 36h23" />
		<g fill="currentColor" stroke="none">
			<circle cx="8" cy="12" r="2.5" />
			<circle cx="8" cy="24" r="2.5" />
			<circle cx="8" cy="36" r="2.5" />
		</g>
	</svg>
</template>
