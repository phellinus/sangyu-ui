<script setup lang="ts">
/** 绘制双色描边太阳图标 */
defineOptions({ name: 'SySunDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#b67715"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<circle cx="24" cy="24" r="11" />
		<path
			stroke="var(--sy-icon-accent-color, #bd5745)"
			d="M24 4v4m0 32v4M4 24h4m32 0h4M10 10l3 3m22 22 3 3m0-28-3 3M13 35l-3 3"
		/>
	</svg>
</template>
