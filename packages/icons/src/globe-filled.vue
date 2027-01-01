<script setup lang="ts">
/** 绘制多色面性地球图标 */
defineOptions({ name: 'SyGlobeFilled' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#2966cd"
		fill="currentColor"
	>
		<circle cx="24" cy="24" r="20" />
		<ellipse
			cx="24"
			cy="24"
			rx="8.5"
			ry="17.5"
			fill="none"
			stroke="var(--sy-icon-accent-color, #5dd4c5)"
			stroke-width="3"
		/>
		<path
			d="M9 19c4.2-2.5 9.5-3.8 15-3.8s10.8 1.3 15 3.8M9 29c4.2 2.5 9.5 3.8 15 3.8s10.8-1.3 15-3.8"
			fill="none"
			stroke="var(--sy-icon-detail-color, #b5e9ff)"
			stroke-width="2.5"
			stroke-linecap="round"
		/>
	</svg>
</template>
